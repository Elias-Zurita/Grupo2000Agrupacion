"use client";

import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";

export default function CTABanner() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 px-4 md:px-8 lg:px-16 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #C8181C 0%, #7f1212 60%, #111827 100%)" }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5" />
      <div className="absolute -bottom-16 -left-16 w-96 h-96 rounded-full bg-white/5" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-5 py-2 mb-8">
            <Users size={16} className="text-white" />
            <span className="text-white text-sm font-medium">Sumate a más de 200 empresas</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
            ¿Tu empresa puede crecer más?
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            Ser parte de Grupo 2000 significa acceder a condiciones comerciales que antes estaban
            reservadas para las grandes cadenas. Ahora al alcance de tu negocio.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => scrollTo("#contacto")}
              className="inline-flex items-center gap-2 bg-white text-brand-red font-bold px-10 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-xl hover:scale-105 text-lg"
            >
              Quiero ser socio
              <ArrowRight size={20} />
            </button>
            <button
              onClick={() => scrollTo("#beneficios")}
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-full hover:border-white hover:bg-white/10 transition-all duration-300"
            >
              Ver beneficios
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
