import Image from "next/image";
import Header from "@/components/Header";
import ProductMenu from "@/components/ProductMenu";

export default function Home() {
  return (
    <main className="bg-[#faf7f2] text-[#30251f] min-h-screen">

      <Header />

      {/* PORTADA */}
      <section
        id="inicio"
        className="bg-[#f5f0e9] px-6 md:px-12 lg:px-20"
      >
        <div className="max-w-7xl mx-auto min-h-[600px] grid md:grid-cols-2 items-center gap-12 lg:gap-20 py-16 md:py-20">

          {/* TEXTO */}
          <div className="max-w-xl">
            <span className="uppercase tracking-[4px] text-amber-800 text-xs font-semibold">
              Café de especialidad
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold mt-6 leading-[1.08] tracking-tight">
              Un buen café
              <br />
              cambia tu día.
            </h1>

            <p className="text-stone-600 mt-6 text-base md:text-lg leading-relaxed max-w-md">
              Disfrutá de nuestros cafés seleccionados y nuestra
              pastelería artesanal en un espacio pensado para vos.
            </p>

            <a
              href="#menu"
              className="inline-block mt-8 bg-[#30251f] text-white px-8 py-4 text-sm rounded-full hover:bg-amber-800 transition-colors duration-300"
            >
              Descubrir nuestro menú
            </a>
          </div>

          {/* FOTOGRAFÍA */}
          <div className="relative w-full aspect-[4/5] md:aspect-[5/4] max-h-[540px] overflow-hidden rounded-lg">
            <Image
              src="/images/cafe-portada.jpeg"
              alt="Café de especialidad servido en una taza"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

        </div>
      </section>




      {/* NOSOTROS */}
      <section id="nosotros" className="bg-[#faf7f2] px-6 md:px-16 lg:px-24 py-24">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <span className="text-amber-800 uppercase tracking-widest text-sm">
              Nuestra historia
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Mucho más que una cafetería
            </h2>
          </div>

          <div className="grid md:grid-cols-2 items-center gap-12 lg:gap-20">

            {/* IMAGEN */}
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/cafe-interior.jpeg"
                alt="Interior cálido y acogedor de Café Central"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* TEXTO */}
            <div className="max-w-xl">

              <div className="w-16 h-1 bg-amber-600 mb-8"></div>

              <p className="text-stone-700 text-xl leading-relaxed">
                En Café Central creemos que los mejores momentos
                comienzan con una buena taza de café.
              </p>

              <p className="text-stone-600 text-lg leading-relaxed mt-6">
                Trabajamos con ingredientes seleccionados y
                dedicación en cada preparación, para ofrecerte
                una experiencia cálida, cercana y de calidad.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* MENU */}
      <ProductMenu />


      {/* CONTACTO */}
      <section
        id="contacto"
        className="bg-[#f5f0e9] px-6 md:px-16 lg:px-24 py-24"
      >
        <div className="max-w-7xl mx-auto">

          {/* ENCABEZADO */}
          <div className="text-center mb-16">
            <span className="text-amber-800 uppercase tracking-widest text-sm">
              Te esperamos
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Vení a vivir la experiencia
            </h2>

            <p className="text-stone-600 mt-5 text-lg">
              Un buen café siempre es una buena idea.
            </p>
          </div>

          {/* INFORMACIÓN */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

            {/* UBICACIÓN */}
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm">

              <h3 className="text-2xl font-bold mb-8">
                Encontranos
              </h3>

              <div className="mb-8">
                <p className="text-amber-800 text-sm font-semibold uppercase tracking-wider">
                  Dirección
                </p>

                <p className="text-stone-700 mt-2 text-lg">
                  Av. Santa Fe 1850
                </p>

                <p className="text-stone-500">
                  Recoleta, Buenos Aires
                </p>
              </div>

              <div>
                <p className="text-amber-800 text-sm font-semibold uppercase tracking-wider">
                  Nuestra propuesta
                </p>

                <p className="text-stone-600 mt-2 leading-relaxed">
                  Café de especialidad, pastelería artesanal
                  y un espacio cálido para disfrutar cada momento.
                </p>
              </div>

            </div>

            {/* HORARIOS */}
            <div className="bg-[#30251f] text-white rounded-2xl p-8 md:p-10 shadow-sm">

              <h3 className="text-2xl font-bold mb-8">
                Horarios de atención
              </h3>

              <div className="space-y-5">

                <div className="flex justify-between gap-4 border-b border-white/20 pb-4">
                  <span className="text-stone-300">
                    Lunes a viernes
                  </span>

                  <span className="font-semibold">
                    08:00 – 20:00
                  </span>
                </div>

                <div className="flex justify-between gap-4 border-b border-white/20 pb-4">
                  <span className="text-stone-300">
                    Sábados y domingos
                  </span>

                  <span className="font-semibold">
                    09:00 – 21:00
                  </span>
                </div>

              </div>

              <p className="text-stone-300 mt-8 leading-relaxed">
                ¿Tenés alguna consulta? Escribinos y
                estaremos encantados de ayudarte.
              </p>

              <a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-7 bg-amber-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-amber-500 transition-colors duration-300"
              >
                Contactar por WhatsApp
              </a>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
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

            <nav className="flex flex-wrap md:justify-end gap-6 text-sm text-stone-300">
              <a href="#inicio" className="hover:text-amber-400 transition">
                Inicio
              </a>

              <a href="#nosotros" className="hover:text-amber-400 transition">
                Nosotros
              </a>

              <a href="#menu" className="hover:text-amber-400 transition">
                Menú
              </a>

              <a href="#contacto" className="hover:text-amber-400 transition">
                Contacto
              </a>
            </nav>

          </div>

          <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-stone-500">
            © 2026 Café Central. Todos los derechos reservados.
          </div>

        </div>

      </footer>


    </main>
  );
}
