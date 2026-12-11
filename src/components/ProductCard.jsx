
import Image from "next/image";

export default function ProductCard({ name, description, price, image }) {
    return (
        <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">

            {/* FOTOGRAFÍA */}
            <div className="relative aspect-[16/10] md:aspect-[4/3] overflow-hidden">
                <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                />
            </div>

            {/* INFORMACIÓN */}
            <div className="p-4 md:p-7">
                <h3 className="text-xl md:text-2xl font-bold">
                    {name}
                </h3>

                <p className="text-stone-600 text-sm md:text-base mt-2 md:mt-3">
                    {description}
                </p>

                <p className="text-amber-800 font-bold text-lg md:text-xl mt-4 md:mt-6">
                    {price}
                </p>
            </div>

        </article>
    );
}
