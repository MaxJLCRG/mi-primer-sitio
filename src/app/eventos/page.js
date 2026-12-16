
import Header from "@/components/Header";
import Footer from "@/components/Footer";



export const metadata = {
    title: "Eventos y experiencias",
    description: "Descubrí los eventos de Café Central: catas de café, talleres de latte art, experiencias de barismo y encuentros para disfrutar del café.",
};



const eventos = [
    {
        numero: "01",
        dia: "18",
        mes: "ENERO",
        titulo: "Una experiencia de café",
        categoria: "CATA DE CAFÉ",
        horario: "16:00 a 18:00 hs",
        descripcion:
            "Descubrí diferentes variedades de café, sus aromas y matices en una experiencia guiada para disfrutar con todos los sentidos.",
        imagen: "/images/espresso.jpeg",
        cupos: "Experiencia introductoria",
    },
    {
        numero: "02",
        dia: "25",
        mes: "ENERO",
        titulo: "El arte detrás de cada taza",
        categoria: "TALLER DE LATTE ART",
        horario: "17:00 a 19:00 hs",
        descripcion:
            "Conocé las técnicas básicas del latte art y descubrí cómo transformar una taza de café en una pequeña obra de arte.",
        imagen: "/images/cappuccino.jpeg",
        cupos: "Taller práctico",
    },
    {
        numero: "03",
        dia: "08",
        mes: "FEBRERO",
        titulo: "El mundo del barismo",
        categoria: "INTRODUCCIÓN AL BARISMO",
        horario: "15:00 a 17:00 hs",
        descripcion:
            "Acercate al mundo del café de especialidad y conocé los métodos, herramientas y secretos de su preparación.",
        imagen: "/images/latte.jpg",
        cupos: "Experiencia guiada",
    },
    {
        numero: "04",
        dia: "15",
        mes: "FEBRERO",
        titulo: "Una tarde para disfrutar",
        categoria: "CAFÉ Y PASTELERÍA",
        horario: "16:30 a 18:30 hs",
        descripcion:
            "Una combinación de sabores, café y pastelería artesanal para compartir una tarde diferente.",
        imagen: "/images/medialunas.jpeg",
        cupos: "Degustación especial",
    },
];

function EventCard({ evento }) {
    const mensaje = encodeURIComponent(
        `Hola, quisiera consultar sobre el evento "${evento.titulo}" de Café Central.`
    );

    return (
        <article className="group overflow-hidden rounded-2xl border border-[#e1d6c5] bg-[#faf7f0] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
            <div className="relative h-64 overflow-hidden">
                <img
                    src={evento.imagen}
                    alt={evento.titulo}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute left-5 top-5 flex flex-col items-center rounded-xl bg-[#30251f] px-4 py-3 text-white shadow-lg">
                    <span className="font-serif text-3xl">{evento.dia}</span>
                    <span className="text-[10px] tracking-[0.2em] text-[#d6bd94]">
                        {evento.mes}
                    </span>
                </div>

                <span className="absolute bottom-4 left-5 rounded-full bg-[#f5f0e5]/95 px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-[#80613a]">
                    {evento.categoria}
                </span>
            </div>

            <div className="p-7 md:p-8">
                <span className="text-xs tracking-wider text-[#a47b43]">
                    EXPERIENCIA {evento.numero}
                </span>

                <h3 className="mt-3 font-serif text-2xl text-[#392d1c]">
                    {evento.titulo}
                </h3>

                <p className="mt-4 min-h-20 text-sm leading-7 text-[#756657]">
                    {evento.descripcion}
                </p>

                <div className="mt-6 space-y-3 border-t border-[#e1d6c5] pt-5 text-sm text-[#756657]">
                    <p>◷ {evento.horario}</p>
                    <p>✦ {evento.cupos}</p>
                </div>

                <a
                    href={`https://wa.me/5491100000000?text=${mensaje}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#30251f] px-6 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#a47b43]"
                >
                    Consultar por este evento
                    <span aria-hidden="true">→</span>
                </a>
            </div>
        </article>
    );
}

export default function EventosPage() {
    return (
        <>
            <Header />

            <main className="flex-1 bg-[#f5f0e5] text-[#392d1c]">
                {/* HERO */}
                <section className="relative overflow-hidden px-6 py-24 md:py-36">
                    <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#c49a5a]/15 blur-3xl" />

                    <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
                        <div>
                            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#a47b43]">
                                Momentos para compartir
                            </p>

                            <h1 className="max-w-xl font-serif text-5xl font-medium leading-tight md:text-7xl">
                                Viví el café
                                <span className="block italic text-[#a47b43]">
                                    de otra manera.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-lg text-base leading-8 text-[#756657] md:text-lg">
                                Encuentros, sabores y experiencias pensadas para descubrir
                                todo lo que existe detrás de una buena taza de café.
                            </p>

                            <a
                                href="#agenda"
                                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#30251f] px-8 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#a47b43]"
                            >
                                Descubrir experiencias
                                <span aria-hidden="true">↓</span>
                            </a>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-4 rounded-[2rem] border border-[#c49a5a]/40" />

                            <img
                                src="/images/cafe-interior.jpeg"
                                alt="Interior cálido de Café Central"
                                className="relative h-[380px] w-full rounded-[1.5rem] object-cover shadow-2xl md:h-[520px]"
                            />

                            <div className="absolute -bottom-6 -left-5 rounded-2xl bg-[#30251f] px-6 py-5 text-white shadow-xl">
                                <p className="font-serif text-2xl italic">Experiencias</p>
                                <p className="mt-1 text-xs tracking-wider text-[#d6bd94]">
                                    CAFÉ · SABORES · ENCUENTROS
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* INTRODUCCIÓN */}
                <section className="px-6 py-20 text-center">
                    <div className="mx-auto max-w-3xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a47b43]">
                            Descubrí algo diferente
                        </p>

                        <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
                            Cada encuentro tiene su propia historia.
                        </h2>

                        <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#756657]">
                            En Café Central creemos que el café es mucho más que una bebida.
                            Es una oportunidad para aprender, compartir y descubrir.
                            Por eso creamos experiencias para disfrutarlo de nuevas maneras.
                        </p>
                    </div>
                </section>

                {/* AGENDA */}
                <section id="agenda" className="bg-[#ebe3d5] px-6 py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-14 text-center">
                            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a47b43]">
                                Reservá tu próximo momento
                            </p>

                            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
                                Próximas experiencias
                            </h2>

                            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#756657]">
                                Conocé nuestra agenda y encontrá la experiencia ideal para vos.
                            </p>
                        </div>

                        <div className="grid gap-7 sm:grid-cols-2">
                            {eventos.map((evento) => (
                                <EventCard key={evento.numero} evento={evento} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* FILOSOFÍA */}
                <section className="px-6 py-24">
                    <div className="mx-auto max-w-5xl text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a47b43]">
                            Nuestra filosofía
                        </p>

                        <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
                            Creemos en el valor de compartir.
                        </h2>

                        <p className="mx-auto mt-7 max-w-2xl leading-8 text-[#756657]">
                            Nos gusta crear espacios donde cada persona pueda descubrir
                            algo nuevo, conocer otros sabores y disfrutar de esos pequeños
                            momentos que hacen especial cada día.
                        </p>

                        <div className="mx-auto mt-10 h-px w-20 bg-[#c49a5a]" />
                    </div>
                </section>

                {/* CIERRE */}
                <section className="bg-[#30251f] px-6 py-24 text-center text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d6bd94]">
                        Café Central · Experiencias
                    </p>

                    <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
                        Tu próxima experiencia comienza acá.
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl leading-8 text-[#d3c5b5]">
                        Explorá nuestra agenda y escribinos para conocer más sobre
                        cada encuentro.
                    </p>

                    <a
                        href="https://wa.me/5491100000000"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#c49a5a] px-8 py-4 text-sm font-semibold text-[#30251f] transition-colors duration-300 hover:bg-[#e0c394]"
                    >
                        Contactar con Café Central
                        <span aria-hidden="true">→</span>
                    </a>
                </section>
            </main>

            <Footer />
        </>
    );
}
