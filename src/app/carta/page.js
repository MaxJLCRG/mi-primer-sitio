
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import carta from "@/data/carta";


export const metadata = {
    title: "Nuestra carta",
    description:
        "Explorá la carta de Café Central: café de especialidad, espresso, cappuccino, pastelería artesanal, infusiones y opciones para cada momento.",
};


export default function CartaPage() {
    return (
        <>
            <Header />

            <main className="min-h-screen bg-[#f5f0e5] text-[#392d1c] px-6 md:px-12 py-16 md:py-24">
                <div className="max-w-6xl mx-auto">

                    {/* Encabezado */}
                    <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b-2 border-[#392d1c] pb-8 mb-12">
                    <div>
                        <p className="font-[family-name:var(--font-parisienne)] text-3xl text-amber-800 mb-2">
                            Nuestros sabores
                        </p>

                        <p className="text-sm tracking-[0.3em] uppercase mb-3 text-amber-800">
                            Café Central · Café de especialidad
                        </p>

                        <h1 className="text-5xl md:text-7xl font-black tracking-tight">
                            Nuestra carta
                        </h1>

                            <p className="mt-4 text-stone-600">
                                Sabores para disfrutar cada momento.
                            </p>
                        </div>

                        <p className="text-sm text-stone-600 md:text-right">
                            Productos artesanales
                            <br />
                            Hechos para disfrutar
                        </p>
                    </header>

                    {/* Categorías y productos */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                        {carta.map((categoria) => (
                            <section key={categoria.categoria}>
                                <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-[0.12em] border-b-2 border-double border-[#8c806d] pb-4 mb-6">
                                    {categoria.categoria}
                                </h2>

                                <div>
                                    {categoria.productos.map((producto) => (
                                        <article
                                            key={producto.nombre}
                                            className="py-4 border-b border-[#b8ad9b]"
                                        >
                                            <div className="flex justify-between items-start gap-4">
                                                <h3 className="font-bold text-lg">
                                                    {producto.nombre}
                                                </h3>

                                                <span className="font-bold text-lg whitespace-nowrap">
                                                    {producto.precio}
                                                </span>
                                            </div>

                                            <p className="mt-2 text-stone-600 leading-relaxed text-sm md:text-base">
                                                {producto.descripcion}
                                            </p>
                                        </article>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>

                    {/* Cierre */}
                    <footer className="border-t-2 border-[#392d1c] mt-16 pt-8 text-center">
                        <p className="text-xl font-semibold">
                            Café Central
                        </p>

                        <p className="text-stone-600 text-sm mt-2">
                            Un buen café siempre es una buena idea.
                        </p>
                    </footer>

                </div>
            </main>

            <Footer />
        </>
    );
}
