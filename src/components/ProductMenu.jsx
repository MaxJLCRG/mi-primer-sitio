import ProductCard from "@/components/ProductCard";
import productos from "@/data/productos";

const categorias = [
    "Cafetería",
    "Pastelería",
    "Bebidas frías",
];

export default function ProductMenu() {
    return (
        <section
            id="menu"
            className="bg-[#eee5da] px-6 md:px-20 py-24"
        >
            <div className="text-center mb-14">
                <p className="text-sm uppercase tracking-widest text-amber-800">
                    Para disfrutar
                </p>

                <h2 className="text-3xl font-bold mt-2">
                    Nuestros favoritos
                </h2>
            </div>

            <div className="max-w-6xl mx-auto space-y-16">
                {categorias.map((categoria) => (
                    <div key={categoria}>
                        <h3 className="text-2xl font-semibold mb-8">
                            {categoria}
                        </h3>

                        <div className="grid md:grid-cols-3 gap-8">
                            {productos
                                .filter(
                                    (producto) => producto.category === categoria
                                )
                                .map((producto) => (
                                    <ProductCard
                                        key={producto.id}
                                        name={producto.name}
                                        description={producto.description}
                                        price={producto.price}
                                        image={producto.image}
                                    />
                                ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}