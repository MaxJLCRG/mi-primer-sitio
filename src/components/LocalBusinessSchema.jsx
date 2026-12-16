export default function LocalBusinessSchema() {
    const datos = {
        "@context": "https://schema.org",
        "@type": "CafeOrCoffeeShop",
        name: "Café Central",
        description:
            "Café de especialidad y pastelería artesanal en un espacio cálido para disfrutar.",
        address: {
            "@type": "PostalAddress",
            streetAddress: "Av. Santa Fe 1850",
            addressLocality: "Buenos Aires",
            addressRegion: "CABA",
            addressCountry: "AR",
        },
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                ],
                opens: "08:00",
                closes: "20:00",
            },
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Saturday", "Sunday"],
                opens: "09:00",
                closes: "21:00",
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(datos),
            }}
        />
    );
}