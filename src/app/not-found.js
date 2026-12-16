import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
    return (
        <>
            <Header />

            <main className="min-h-[70vh] flex flex-col items-center justify-center bg-[#faf7f2] px-6 py-24 text-center text-[#30251f]">

                <span className="font-[family-name:var(--font-parisienne)] text-3xl text-amber-800">
                    Café Central
                </span>

                <p className="mt-8 font-serif text-8xl font-medium text-[#a47b43] md:text-9xl">
                    404
                </p>

                <div className="my-6 h-px w-20 bg-amber-700" />

                <h1 className="max-w-xl font-serif text-3xl font-semibold md:text-4xl">
                    Parece que esta página no existe.
                </h1>

                <p className="mt-5 max-w-md leading-7 text-stone-600">
                    No encontramos lo que estabas buscando.
                    Pero siempre hay un buen café esperándote en casa.
                </p>

                <Link
                    href="/"
                    className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#30251f] px-8 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#a47b43]"
                >
                    Volver al inicio
                    <span aria-hidden="true">→</span>
                </Link>

            </main>

            <Footer />
        </>
    );
}