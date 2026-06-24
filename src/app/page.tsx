import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import QuienesSomos from "@/components/sections/QuienesSomos";
import NuestraRed from "@/components/sections/NuestraRed";
import Beneficios from "@/components/sections/Beneficios";
import Cobertura from "@/components/sections/Cobertura";
import Novedades from "@/components/sections/Novedades";
import Galeria from "@/components/sections/Galeria";
import CTABanner from "@/components/sections/CTABanner";
import Contacto from "@/components/sections/Contacto";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <QuienesSomos />
      <NuestraRed />
      <Beneficios />
      <Cobertura />
      <Novedades />
      <Galeria />
      <CTABanner />
      <Contacto />
      <Footer />
    </main>
  );
}
