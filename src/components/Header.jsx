
export default function Header() {
    return (
        <header className="flex items-center justify-between px-6 md:px-12 py-5 bg-[#211b17] text-white">

            {/* Logo */}
            <a
                href="#inicio"
                className="text-xl font-bold tracking-wide"
            >
                Café Central
            </a>

            {/* Navegación */}
            <nav className="hidden md:flex items-center gap-8 text-sm">
                <a href="#inicio" className="transition-colors duration-300 hover:text-amber-400">
                    Inicio
                </a>

                <a href="#nosotros" className="transition-colors duration-300 hover:text-amber-400">
                    Nosotros
                </a>

                <a href="#menu" className="transition-colors duration-300 hover:text-amber-400">
                    Menú
                </a>

                <a href="#contacto" className="transition-colors duration-300 hover:text-amber-400">
                    Contacto
                </a>
            </nav>

            {/* Botón */}
            <a
                href="#contacto"
                className="bg-amber-600 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 hover:bg-amber-500"
            >
                Contactanos
            </a>

        </header>
    );
}
