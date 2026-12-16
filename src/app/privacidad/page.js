import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
    title: "Política de privacidad",
    description:
        "Conocé cómo Café Central contempla la privacidad y el tratamiento de los datos personales de sus visitantes.",
};

const secciones = [
    {
        titulo: "1. Información general",
        texto:
            "Esta política describe los criterios generales de privacidad previstos para Café Central y la información que podría recopilarse mediante sus canales de comunicación y servicios digitales.",
    },
    {
        titulo: "2. Información que podría recopilarse",
        texto:
            "En función de las funcionalidades que se incorporen al sitio, podrían solicitarse datos como nombre, dirección de correo electrónico, número de teléfono o información necesaria para responder consultas, gestionar reservas y brindar atención al cliente.",
    },
    {
        titulo: "3. Uso de la información",
        texto:
            "La información proporcionada podría utilizarse para responder consultas, gestionar solicitudes, brindar información sobre productos y servicios y mejorar la experiencia de navegación.",
    },
    {
        titulo: "4. Servicios de terceros",
        texto:
            "El sitio podría incorporar servicios externos, como WhatsApp, Google Maps y herramientas de análisis. Cada servicio puede contar con sus propias políticas de privacidad y condiciones de uso.",
    },
    {
        titulo: "5. Cookies y tecnologías similares",
        texto:
            "En caso de incorporar cookies o tecnologías de seguimiento, se deberá informar su finalidad y proporcionar los mecanismos de consentimiento que correspondan según la normativa aplicable.",
    },
    {
        titulo: "6. Protección de la información",
        texto:
            "El responsable del sitio deberá implementar medidas técnicas y organizativas apropiadas para proteger los datos personales frente al acceso, uso, modificación o divulgación no autorizados.",
    },
    {
        titulo: "7. Derechos de los usuarios",
        texto:
            "Los usuarios podrán ejercer los derechos de acceso, rectificación, actualización y supresión de sus datos personales conforme a la legislación aplicable.",
    },
    {
        titulo: "8. Contacto",
        texto:
            "Para consultas relacionadas con la privacidad y el tratamiento de datos personales, se deberá habilitar un canal de contacto oficial del responsable del sitio.",
    },
];

export default function PrivacidadPage() {
    return (
        <>
            <Header />

            <main className="flex-1 bg-[#faf7f2] px-6 py-20 text-[#30251f] md:px-12 md:py-28">
                <div className="mx-auto max-w-4xl">

                    <header className="mb-16 border-b border-[#d8cbb8] pb-10">
                        <p className="font-[family-name:var(--font-parisienne)] text-3xl text-amber-800">
                            Tu privacidad importa
                        </p>

                        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-amber-800">
                            Información y transparencia
                        </p>

                        <h1 className="mt-4 font-serif text-4xl font-semibold md:text-6xl">
                            Política de privacidad
                        </h1>

                        <p className="mt-6 max-w-2xl leading-8 text-stone-600">
                            En Café Central consideramos importante el cuidado de la
                            información personal y la transparencia en el uso de nuestros
                            canales digitales.
                        </p>
                    </header>

                    <div className="space-y-10">
                        {secciones.map((seccion) => (
                            <section key={seccion.titulo}>
                                <h2 className="mb-4 font-serif text-2xl font-semibold">
                                    {seccion.titulo}
                                </h2>

                                <p className="leading-8 text-stone-600">
                                    {seccion.texto}
                                </p>
                            </section>
                        ))}
                    </div>

                    <div className="mt-16 border-t border-[#d8cbb8] pt-8">
                        <p className="text-sm leading-7 text-stone-500">
                            Documento modelo para fines demostrativos. Esta página no
                            constituye una política de privacidad definitiva. Antes de su
                            publicación deberá completarse con los datos del responsable,
                            las prácticas reales de tratamiento y las disposiciones legales
                            aplicables.
                        </p>
                    </div>

                </div>
            </main>

            <Footer />
        </>
    );
}