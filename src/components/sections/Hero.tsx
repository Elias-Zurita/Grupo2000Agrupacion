"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, ShoppingCart, TrendingUp, Users } from "lucide-react";

const floatingCards = [
  { icon: ShoppingCart, label: "Supermercados", value: "200+", color: "bg-brand-red" },
  { icon: TrendingUp, label: "Años de trayectoria", value: "35+", color: "bg-brand-gold" },
  { icon: Users, label: "Socios activos", value: "500K+", color: "bg-brand-navy" },
];

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #111827 0%, #1a2744 45%, #7f1212 85%, #C8181C 100%)",
      }}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large circle top-right */}
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #C8181C, transparent)" }}
        />
        {/* Circle bottom-left */}
        <div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #E5A020, transparent)" }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Diagonal stripe */}
        <div
          className="absolute top-0 right-0 w-1/2 h-full opacity-5"
          style={{
            background:
              "repeating-linear-gradient(-45deg, white, white 1px, transparent 1px, transparent 30px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 w-full pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                Fundada en 1987 · Asociación de Colaboración Empresaria
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6"
            >
              Más de 35 años{" "}
              <span className="text-brand-gold">potenciando</span> el crecimiento del{" "}
              <span className="text-brand-red">retail argentino</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg text-white/70 leading-relaxed mb-10 max-w-xl"
            >
              Una red estratégica que integra supermercados, mayoristas y distribuidores para
              generar oportunidades de negocio, competitividad y crecimiento sostenible.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => scrollTo("#quienes-somos")}
                className="inline-flex items-center gap-2 bg-brand-red text-white font-semibold px-8 py-4 rounded-full hover:bg-brand-redDark transition-all duration-300 shadow-lg hover:shadow-red-900/40 hover:shadow-2xl hover:scale-105"
              >
                Conocé la Agrupación
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollTo("#contacto")}
                className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-full hover:border-white hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                Contactanos
              </button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap gap-8 mt-14 pt-10 border-t border-white/15"
            >
              {[
                { value: "35+", label: "Años de trayectoria" },
                { value: "200+", label: "Empresas vinculadas" },
                { value: "30+", label: "Sucursales activas" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="text-3xl font-display font-bold text-white">{value}</div>
                  <div className="text-sm text-white/50 mt-1">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual cards */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative w-[420px] h-[480px]">
              {/* Central card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-72 h-72 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center shadow-2xl">
                  <div className="w-20 h-20 rounded-2xl bg-brand-red flex items-center justify-center mb-4 shadow-lg">
                    <Users size={36} className="text-white" />
                  </div>
                  <div className="text-5xl font-display font-bold text-white mb-2">200+</div>
                  <div className="text-white/60 text-sm font-medium uppercase tracking-wider">
                    Empresas Unidas
                  </div>
                </div>
              </motion.div>

              {/* Floating card 1 */}
              <motion.div
                initial={{ opacity: 0, x: -40, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute -top-4 -left-8 bg-white rounded-2xl p-5 shadow-2xl w-44"
                style={{ animation: "float1 4s ease-in-out infinite" }}
              >
                <div className="w-10 h-10 rounded-xl bg-brand-gold/15 flex items-center justify-center mb-3">
                  <TrendingUp size={20} className="text-brand-gold" />
                </div>
                <div className="text-2xl font-display font-bold text-brand-dark">35+</div>
                <div className="text-xs text-gray-500 mt-1">Años de liderazgo</div>
              </motion.div>

              {/* Floating card 2 */}
              <motion.div
                initial={{ opacity: 0, x: 40, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -bottom-4 -right-8 bg-brand-red rounded-2xl p-5 shadow-2xl w-44"
                style={{ animation: "float2 4s ease-in-out infinite 2s" }}
              >
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3">
                  <ShoppingCart size={20} className="text-white" />
                </div>
                <div className="text-2xl font-display font-bold text-white">30+</div>
                <div className="text-xs text-white/70 mt-1">Sucursales activas</div>
              </motion.div>

              {/* Floating card 3 */}
              <motion.div
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute top-1/2 -right-12 -translate-y-1/2 bg-brand-navy rounded-2xl p-5 shadow-2xl w-40 border border-white/10"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-red/20 flex items-center justify-center mb-3">
                  <span className="text-brand-red font-bold text-lg">GBA</span>
                </div>
                <div className="text-sm font-semibold text-white">Cobertura</div>
                <div className="text-xs text-white/50 mt-1">Nacional</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo("#quienes-somos")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-white/80 transition-colors"
      >
        <span className="text-xs uppercase tracking-widest">Desplazar</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>

      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-12px) rotate(-2deg); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) rotate(2deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
      `}</style>
    </section>
  );
}
