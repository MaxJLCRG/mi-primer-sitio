
export default function Header() {
    return (
        <header className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 md:px-8 lg:px-12 py-3 md:py-4 bg-[#211b17] text-white">

            {/* LOGO */}
            <a
                href="#inicio"
                className="flex items-center justify-center md:justify-start shrink-0"
                aria-label="Café Central - Inicio"
            >
                <img
                    src="/images/logo-cafe-central-horizontal.png"
                    alt="Café Central - Café de especialidad"
                    className="w-[190px] sm:w-[220px] md:w-[250px] h-auto object-contain"
                />
            </a>

            {/* NAVEGACIÓN PARA COMPUTADORAS */}
            <nav className="hidden md:flex items-center justify-center gap-7 lg:gap-9 text-base font-medium">

                <a href="#inicio" className="hover:text-amber-400 transition-colors">
                    Inicio
                </a>

                <a href="#nosotros" className="hover:text-amber-400 transition-colors">
                    Nosotros
                </a>

                <a href="#menu" className="hover:text-amber-400 transition-colors">
                    Menú
                </a>

                <a href="#contacto" className="hover:text-amber-400 transition-colors">
                    Contacto
                </a>

            </nav>

            {/* BOTONES */}
            <div className="flex items-center justify-center md:justify-end gap-3">

                {/* CONTACTO */}
                <a
                    href="#contacto"
                    className="bg-amber-600 px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-amber-500 transition-colors"
                >
                    Contactanos
                </a>

                {/* MENÚ PARA CELULARES */}
                <details className="relative md:hidden">

                    <summary className="list-none cursor-pointer border border-white/30 rounded-full px-4 py-2 text-sm hover:bg-white/10">
                        Menú ☰
                    </summary>

                    <nav className="absolute right-0 top-full mt-3 w-48 bg-[#30251f] rounded-xl shadow-xl p-3 flex flex-col gap-1 z-50">

                        <a href="#inicio" className="p-3 rounded-lg hover:bg-white/10">
                            Inicio
                        </a>

                        <a href="#nosotros" className="p-3 rounded-lg hover:bg-white/10">
                            Nosotros
                        </a>

                        <a href="#menu" className="p-3 rounded-lg hover:bg-white/10">
                            Menú
                        </a>

                        <a href="#contacto" className="p-3 rounded-lg hover:bg-white/10">
                            Contacto
                        </a>

                    </nav>

                </details>

            </div>

        </header>
    );
}
