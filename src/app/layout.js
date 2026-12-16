
import {
  Cormorant_Garamond,
  Montserrat,
  Parisienne,
} from "next/font/google";

import "./globals.css";
import ScrollResistance from "@/components/ScrollResistance";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const parisienne = Parisienne({
  variable: "--font-parisienne",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata = {
  title: {
    default: "Café Central | Café de especialidad",
    template: "%s | Café Central",
  },
  description:
    "Descubrí Café Central: café de especialidad, pastelería artesanal y un espacio cálido para disfrutar cada momento.",
  applicationName: "Café Central",

  robots: {
    index: false,
    follow: false,
  },

  openGraph: {
    title: "Café Central | Café de especialidad",
    description:
      "Café de especialidad y pastelería artesanal en un espacio pensado para vos.",
    siteName: "Café Central",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/images/cafe-central-social.png",
        width: 1200,
        height: 630,
        alt: "Café de especialidad en una taza de cerámica artesanal.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Café Central | Café de especialidad",
    description:
      "Café de especialidad y pastelería artesanal en un espacio pensado para vos.",
    images: ["/images/cafe-central-social.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${montserrat.variable} ${parisienne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ScrollResistance>
          {children}
        </ScrollResistance>
      </body>
    </html>
  );
}
