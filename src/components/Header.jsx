export default function Header() {
    return (
        <header className="relative flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 md:px-12 py-4 md:py-5 bg-[#211b17] text-white">

            {/* LOGO */}
            <a
                href="#inicio"
                className="text-lg sm:text-xl font-bold tracking-wide"
            >
                Café Central
            </a>

            {/* NAVEGACIÓN PARA COMPUTADORAS */}
            <nav className="hidden md:flex items-center gap-8 text-sm">
                <a
                    href="#inicio"
                    className="hover:text-amber-400 transition-colors"
                >
                    Inicio
                </a>

                <a
                    href="#nosotros"
                    className="hover:text-amber-400 transition-colors"
                >
                    Nosotros
                </a>

                <a
                    href="#menu"
                    className="hover:text-amber-400 transition-colors"
                >
                    Menú
                </a>

                <a
                    href="#contacto"
                    className="hover:text-amber-400 transition-colors"
                >
                    Contacto
                </a>
            </nav>

            {/* BOTONES */}
            <div className="flex items-center gap-3">

                {/* CONTACTO */}
                <a
                    href="#contacto"
                    className="bg-amber-600 px-3 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold hover:bg-amber-500 transition-colors"
                >
                    Contactanos
                </a>

                {/* MENÚ PARA CELULARES */}
                <details className="relative md:hidden">

                    <summary className="list-none cursor-pointer border border-white/30 rounded-full px-4 py-2 text-sm hover:bg-white/10">
                        Menú ☰
                    </summary>

                    <nav className="absolute right-0 top-full mt-3 w-48 bg-[#30251f] rounded-xl shadow-xl p-3 flex flex-col gap-1 z-50">

                        <a
                            href="#inicio"
                            className="p-3 rounded-lg hover:bg-white/10"
                        >
                            Inicio
                        </a>

                        <a
                            href="#nosotros"
                            className="p-3 rounded-lg hover:bg-white/10"
                        >
                            Nosotros
                        </a>

                        <a
                            href="#menu"
                            className="p-3 rounded-lg hover:bg-white/10"
                        >
                            Menú
                        </a>

                        <a
                            href="#contacto"
                            className="p-3 rounded-lg hover:bg-white/10"
                        >
                            Contacto
                        </a>

                    </nav>

                </details>

            </div>

        </header>
    );
}