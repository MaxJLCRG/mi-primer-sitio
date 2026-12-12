
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Café Central | Café de especialidad",
    template: "%s | Café Central",
  },
  description:
    "Descubrí Café Central: café de especialidad, pastelería artesanal y un espacio cálido para disfrutar cada momento.",
  applicationName: "Café Central",
  openGraph: {
    title: "Café Central | Café de especialidad",
    description:
      "Café de especialidad y pastelería artesanal en un espacio pensado para vos.",
    siteName: "Café Central",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
