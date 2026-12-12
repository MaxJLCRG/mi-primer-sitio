"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import productos from "@/data/productos";

const categorias = [
    "Cafetería",
    "Pastelería",
    "Bebidas frías",
];

export default function ProductMenu() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [origin, setOrigin] = useState({ x: 50, y: 50 });
    const [expanded, setExpanded] = useState(false);

    const openProduct = (producto, card) => {
        const rect = card.getBoundingClientRect();
        const modalWidth = Math.min(900, window.innerWidth - 32);
        const modalHeight = Math.min(650, window.innerHeight - 32);

        const modalLeft = (window.innerWidth - modalWidth) / 2;
        const modalTop = (window.innerHeight - modalHeight) / 2;

        setOrigin({
            x: rect.left + rect.width / 2 - modalLeft,
            y: rect.top + rect.height / 2 - modalTop,
        });

        setSelectedProduct(producto);
        setExpanded(false);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => setExpanded(true));
        });
    };

    const closeProduct = () => {
        setExpanded(false);
        setTimeout(() => setSelectedProduct(null), 350);
    };

    useEffect(() => {
        if (!selectedProduct) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") closeProduct();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [selectedProduct]);

    return (
        <section
            id="menu"
            className="bg-[#eee5da] px-6 md:px-20 py-24"
        >
            <div className="text-center mb-14">
                <p className="text-sm uppercase tracking-widest text-amber-800">
                    Para disfrutar
                </p>

                <h2 className="text-3xl md:text-4xl font-bold mt-2">
                    Nuestros favoritos
                </h2>

                <p className="text-stone-600 mt-4">
                    Descubrí nuestras especialidades.
                </p>
            </div>

            <div className="max-w-6xl mx-auto space-y-16">
                {categorias.map((categoria) => (
                    <div key={categoria}>
                        <h3 className="text-2xl font-semibold mb-8">
                            {categoria}
                        </h3>

                        <div className="grid md:grid-cols-3 gap-8">
                            {productos
                                .filter((producto) => producto.category === categoria)
                                .map((producto) => (
                                    <ProductCard
                                        key={producto.id}
                                        producto={producto}
                                        onSelect={openProduct}
                                    />
                                ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* FICHA EXPANDIDA */}
            {selectedProduct && (
                <div
                    className={`product-overlay ${expanded ? "product-overlay-visible" : ""
                        }`}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) closeProduct();
                    }}
                    onTouchStart={(event) => {
                        if (event.target === event.currentTarget) {
                            event.currentTarget.dataset.touchStarted = "true";
                        }
                    }}
                    onTouchEnd={(event) => {
                        if (
                            event.target === event.currentTarget &&
                            event.currentTarget.dataset.touchStarted === "true"
                        ) {
                            closeProduct();
                        }
                    }}
                >
                    <article
                        className={`product-detail ${expanded ? "product-detail-expanded" : ""
                            }`}
                        style={{
                            transformOrigin: `${origin.x}px ${origin.y}px`,
                        }}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="product-detail-title"
                    >
                        <button
                            type="button"
                            onClick={closeProduct}
                            aria-label="Cerrar ficha"
                            className="absolute z-20 top-4 right-4 w-10 h-10 rounded-full bg-[#30251f]/90 text-white text-xl hover:bg-amber-800 transition-colors"
                        >
                            ×
                        </button>

                        <div className="grid md:grid-cols-2 min-h-full">
                            {/* FOTOGRAFÍA */}
                            <div className="relative min-h-[230px] md:min-h-[480px]">
                                <Image
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>

                            {/* INFORMACIÓN */}
                            <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center">
                                <span className="text-amber-800 uppercase tracking-[3px] text-xs font-semibold">
                                    {selectedProduct.category}
                                </span>

                                <h3
                                    id="product-detail-title"
                                    className="text-3xl md:text-4xl font-semibold mt-3 text-[#30251f]"
                                >
                                    {selectedProduct.name}
                                </h3>

                                <p className="text-amber-800 text-2xl font-bold mt-5">
                                    {selectedProduct.price}
                                </p>

                                <p className="text-stone-600 leading-relaxed mt-5">
                                    {selectedProduct.description}
                                </p>

                                <div className="border-t border-stone-200 mt-7 pt-6">
                                    <h4 className="font-semibold text-[#30251f]">
                                        Ingredientes y preparación
                                    </h4>
                                    <p className="text-stone-500 text-sm mt-2">
                                        Información pendiente de completar por Café Central.
                                    </p>
                                </div>

                                <div className="border-t border-stone-200 mt-6 pt-6">
                                    <h4 className="font-semibold text-[#30251f]">
                                        Alérgenos
                                    </h4>
                                    <p className="text-stone-500 text-sm mt-2">
                                        Consultar disponibilidad e ingredientes en el local.
                                    </p>
                                </div>

                                <div className="border-t border-stone-200 mt-6 pt-6">
                                    <h4 className="font-semibold text-[#30251f]">
                                        Valoración de Café Central
                                    </h4>

                                    <p className="text-stone-500 text-sm mt-2">
                                        La valoración del establecimiento estará disponible próximamente.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </article>
                </div>
            )}
        </section>
    );
}
