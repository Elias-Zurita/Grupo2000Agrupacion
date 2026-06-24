"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Quiénes Somos", href: "#quienes-somos" },
  { label: "Nuestra Red", href: "#nuestra-red" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Cobertura", href: "#cobertura" },
  { label: "Novedades", href: "#novedades" },
  { label: "Galería", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl px-4 py-2 inline-block mb-6">
              <div className="relative w-[150px] h-[56px]">
                <Image
                  src="/logo.jpg"
                  alt="Grupo 2000 Agrupación"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Asociación de Colaboración Empresaria fundada en 1987 que une supermercados,
              mayoristas y distribuidores de Argentina para potenciar su competitividad.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red transition-colors duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6 text-lg">Navegación</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="flex items-center gap-2 text-gray-400 hover:text-brand-red transition-colors text-sm group"
                  >
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6 text-lg">La Agrupación</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Fundada en 1987</li>
              <li>Presidida por Gabriel Rosica</li>
              <li>Asociación de Colaboración Empresaria</li>
              <li>Marca: Super 2000</li>
              <li>+200 empresas vinculadas</li>
              <li>Presencia nacional</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-6 text-lg">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={18} className="text-brand-red mt-0.5 flex-shrink-0" />
                <span>Tortuguitas, Buenos Aires, Argentina</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone size={18} className="text-brand-red flex-shrink-0" />
                <a href="tel:+541100000000" className="hover:text-white transition-colors">
                  +54 11 0000-0000
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail size={18} className="text-brand-red flex-shrink-0" />
                <a
                  href="mailto:contacto@grupo2000.com.ar"
                  className="hover:text-white transition-colors"
                >
                  contacto@grupo2000.com.ar
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Grupo 2000 Agrupación. Todos los derechos reservados.
          </p>
          <p className="text-sm text-gray-500">
            Asociación de Colaboración Empresaria — Tortuguitas, Buenos Aires
          </p>
        </div>
      </div>
    </footer>
  );
}
