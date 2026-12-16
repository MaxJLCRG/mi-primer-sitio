import Image from "next/image";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import RevealFooter from "@/components/RevealFooter";

export default function Footer() {
    return (
        <RevealFooter>
            <footer className="bg-[#211b17] text-white px-6 md:px-16 lg:px-24 py-12">

                <div className="max-w-7xl mx-auto">

                    <div className="grid md:grid-cols-2 gap-10 items-center">

                        <div>
                            <h2 className="text-2xl font-bold tracking-wide">
                                Café Central
                            </h2>

                            <p className="text-stone-400 mt-3 max-w-md leading-relaxed">
                                Café de especialidad y momentos para disfrutar.
                                Te esperamos para compartir una buena taza de café.
                            </p>
                        </div>

                        <div className="flex flex-col gap-6 md:items-end">

                            <nav className="flex flex-wrap gap-6 text-sm text-stone-300">
                                <a href="/#inicio" className="hover:text-amber-400 transition">
                                    Inicio
                                </a>

                                <a href="/#nosotros" className="hover:text-amber-400 transition">
                                    Nosotros
                                </a>

                                <a href="/#menu" className="hover:text-amber-400 transition">
                                    Menú
                                </a>

                                <a href="/eventos" className="hover:text-amber-400 transition">
                                    Eventos
                                </a>

                                <a href="/privacidad" className="hover:text-amber-400 transition">
                                    Privacidad
                                </a>

                                <a href="/#contacto" className="hover:text-amber-400 transition">
                                    Contacto
                                </a>
                            </nav>

                            <div className="flex items-center gap-5">

                                <a
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram de Café Central"
                                    className="text-white hover:text-amber-400 transition-colors duration-300"
                                >
                                    <FaInstagram size={30} />
                                </a>

                                <a
                                    href="https://www.facebook.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook de Café Central"
                                    className="text-white hover:text-amber-400 transition-colors duration-300"
                                >
                                    <FaFacebookF size={27} />
                                </a>

                            </div>

                        </div>

                    </div>

                    <div className="border-t border-white/10 mt-10 pt-6 text-center">

                        <p className="text-sm text-stone-500">
                            © 2026 Café Central. Todos los derechos reservados.
                        </p>

                        <div className="mt-7 flex flex-col items-center gap-2">

                            <p className="text-xs text-stone-400">
                                ¿Necesitás una página web para tu negocio?
                            </p>

                            <p className="text-sm text-stone-300">
                                Diseñado y desarrollado por
                            </p>

                            <Image
                                src="/images/LogoJL.png"
                                alt="JL - Jiménez Lozano"
                                width={220}
                                height={147}
                                className="w-40 h-auto mix-blend-screen"
                                priority
                            />

                            <p className="text-xs font-semibold tracking-[0.25em] text-stone-300">
                                JIMÉNEZ LOZANO
                            </p>

                            <p className="text-xs text-stone-500">
                                Diseño web · Desarrollo digital
                            </p>

                        </div>

                    </div>

                </div>

            </footer>
        </RevealFooter>
    );
}