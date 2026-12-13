"use client";

import { useEffect, useState } from "react";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const links = [
        { href: "#inicio", label: "Inicio" },
        { href: "#nosotros", label: "Nosotros" },
        { href: "#menu", label: "Menú" },
        { href: "/carta", label: "Carta completa", isPage: true },
        { href: "#contacto", label: "Contacto" },
    ];

    // Detectar desplazamiento
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    // Navegación entre secciones
    const navigateToSection = (event, href) => {
        event.preventDefault();
        closeMenu();

        if (window.location.pathname !== "/") {
            window.location.href = `/${href}`;
            return;
        }

        const section = document.getElementById(href.substring(1));

        if (!section) return;

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        requestAnimationFrame(() => {
            section.scrollIntoView({
                behavior: reduceMotion ? "auto" : "smooth",
                block: "start",
            });
        });
    };

    const headerClass = `
        sticky top-0 z-50
        grid grid-cols-1 md:grid-cols-[1fr_auto_1fr]
        items-center gap-4
        px-4 sm:px-6 md:px-8 lg:px-12 py-3 md:py-4
        text-white
        transition-[width,max-width,border-radius,background-color,box-shadow,top]
        duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]
    ${
        scrolled
        ? "fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] md:w-[calc(100%-64px)] max-w-7xl rounded-2xl md:rounded-full bg-[#211b17]/95 backdrop-blur-md shadow-2xl border border-white/10"
        : "relative w-full max-w-none rounded-none bg-[#211b17]"
    }
    `;

    return (
        <header className={headerClass}>

            {/* LOGO */}
            <a
                href="/#inicio"
                onClick={(event) => navigateToSection(event, "#inicio")}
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
            <nav className="hidden md:flex items-center justify-center gap-5 lg:gap-7 text-sm lg:text-base font-medium">
                {links.map((link) => (
                    <a
                        key={link.href}
                        href={link.isPage ? link.href : `/${link.href}`}
                        onClick={
                            link.isPage
                                ? closeMenu
                                : (event) => navigateToSection(event, link.href)
                        }
                        className="whitespace-nowrap hover:text-amber-400 transition-colors duration-300"
                    >
                        {link.label}
                    </a>
                ))}
            </nav>

            {/* BOTONES */}
            <div className="relative flex items-center justify-center md:justify-end gap-3">

                {/* CONTACTO */}
                <a
                    href="/#contacto"
                    onClick={(event) => navigateToSection(event, "#contacto")}
                    className="bg-amber-600 px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-amber-500 transition-colors duration-300 whitespace-nowrap"
                >
                    Contactanos
                </a>

                {/* BOTÓN DEL MENÚ MÓVIL */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                    className="md:hidden border border-white/30 rounded-full w-11 h-10 flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                >
                    <span className="text-xl transition-transform duration-300">
                        {menuOpen ? "✕" : "☰"}
                    </span>
                </button>

                {/* MENÚ DESPLEGABLE */}
                <nav
                    id="mobile-navigation"
                    aria-hidden={!menuOpen}
                    className={`absolute right-0 top-full mt-3 w-52 bg-[#30251f] rounded-xl shadow-2xl p-3 flex flex-col gap-1 overflow-hidden origin-top transition-all duration-300 ease-in-out md:hidden ${menuOpen
                        ? "max-h-96 opacity-100 translate-y-0"
                        : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
                        }`}
                >
                    {links.map((link, index) => (
                        <a
                            key={link.href}
                            href={link.isPage ? link.href : `/${link.href}`}
                            tabIndex={menuOpen ? 0 : -1}
                            onClick={
                                link.isPage
                                    ? closeMenu
                                    : (event) => navigateToSection(event, link.href)
                            }
                            style={{
                                transitionDelay: menuOpen
                                    ? `${index * 45}ms`
                                    : "0ms",
                            }}
                            className={`p-3 rounded-lg hover:bg-white/10 transition-all duration-300 ${menuOpen
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-2"
                                }`}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

            </div>
        </header>
    );
}