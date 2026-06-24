import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grupo 2000 Agrupación | Potenciando el Retail Argentino desde 1987",
  description:
    "Grupo 2000 es una asociación de colaboración empresaria que integra supermercados, mayoristas y distribuidores de Argentina para generar mejores condiciones comerciales, competitividad y crecimiento sostenible.",
  keywords: [
    "Grupo 2000",
    "agrupación empresaria",
    "supermercados Argentina",
    "mayoristas",
    "distribuidores",
    "retail argentino",
    "compras conjuntas",
    "Super 2000",
  ],
  authors: [{ name: "Grupo 2000 Agrupación" }],
  openGraph: {
    title: "Grupo 2000 Agrupación | Más de 35 años potenciando el retail argentino",
    description:
      "Una red estratégica que integra supermercados, mayoristas y distribuidores para generar oportunidades de negocio y crecimiento sostenible.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
