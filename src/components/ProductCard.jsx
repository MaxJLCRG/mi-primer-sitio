
import Image from "next/image";

export default function ProductCard({ producto, onSelect }) {
    const { name, description, price, image } = producto;

    return (
        <button
        type="button"
        onClick={(event) => onSelect(producto, event.currentTarget)}
        aria-label={`Ver detalles de ${name}`}
        className="product-card group text-left w-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-amber-700"
        >
        <div className="relative aspect-[16/10] md:aspect-[4/3] overflow-hidden">
            <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 bg-[#30251f]/85 text-white text-xs px-3 py-2 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            Ver detalles +
            </span>
        </div>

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
        </button>
    );
    }
