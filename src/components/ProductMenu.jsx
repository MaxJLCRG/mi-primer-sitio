 "use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import productos from "@/data/productos";

const categorias = ["Cafetería", "Pastelería", "Bebidas frías"];

export default function ProductMenu() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [origin, setOrigin] = useState({ x: 50, y: 50 });
    const [expanded, setExpanded] = useState(false);
    const detailRef = useRef(null);
    const closeTimerRef = useRef(null);

    const openProduct = (producto, card) => {
        if (closeTimerRef.current) {
            window.clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
        }

        const rect = card.getBoundingClientRect();
        setOrigin({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
        });
        setSelectedProduct(producto);
        setExpanded(false);
    };

    const closeProduct = () => {
        setExpanded(false);

        if (closeTimerRef.current) {
            window.clearTimeout(closeTimerRef.current);
        }

        closeTimerRef.current = window.setTimeout(() => {
            setSelectedProduct(null);
            closeTimerRef.current = null;
        }, 350);
    };

    // Calcula el punto de origen usando el tamaño real de la ficha,
    // tanto en escritorio como en celular.
    useLayoutEffect(() => {
        if (!selectedProduct || !detailRef.current) return;

        const detail = detailRef.current;
        const rect = detail.getBoundingClientRect();
        const cardCenter = origin;

        setOrigin({
            x: cardCenter.x - rect.left,
            y: cardCenter.y - rect.top,
        });

        requestAnimationFrame(() => {
            requestAnimationFrame(() => setExpanded(true));
        });
        // Se ejecuta al abrir una ficha nueva.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedProduct]);

    useEffect(() => {
        if (!selectedProduct) return;

        const previousOverflow = document.body.style.overflow;
        const handleKeyDown = (event) => {
            if (event.key === "Escape") closeProduct();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [selectedProduct]);

    useEffect(() => {
        return () => {
            if (closeTimerRef.current) {
                window.clearTimeout(closeTimerRef.current);
            }
        };
    }, []);

    return (
        <section id="menu" className="bg-[#eee5da] px-6 md:px-20 py-24">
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

            {selectedProduct && (
                <div
                    className={`product-overlay ${expanded ? "product-overlay-visible" : ""}`}
                    onClick={(event) => {
                        if (event.target === event.currentTarget) closeProduct();
                    }}
                >
                    <article
                        ref={detailRef}
                        className={`product-detail ${expanded ? "product-detail-expanded" : ""}`}
                        style={{
                            transformOrigin: `${origin.x}px ${origin.y}px`,
                        }}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="product-detail-title"
                    >
                        <div className="product-detail-close">
                            <button
                                type="button"
                                onClick={closeProduct}
                                aria-label="Cerrar ficha"
                                className="w-10 h-10 rounded-full bg-[#30251f]/90 text-white text-xl hover:bg-amber-800 transition-colors"
                            >
                                ×
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2">
                            <div className="product-detail-image relative">
                                <Image
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>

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
