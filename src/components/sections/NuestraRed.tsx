"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Warehouse, Truck, Package, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const categorias = [
  {
    icon: ShoppingCart,
    title: "Supermercados",
    count: "120+",
    desc: "Cadenas y negocios de autoservicio que brindan servicio directo al consumidor final en todo el país, potenciados por la marca Super 2000.",
    color: "bg-brand-red",
    bg: "bg-red-50",
    border: "border-red-100",
    textColor: "text-brand-red",
    features: ["Marca compartida Super 2000", "Gestión por categorías", "Acuerdos exclusivos"],
  },
  {
    icon: Warehouse,
    title: "Mayoristas",
    count: "50+",
    desc: "Operadores mayoristas que abastecen a la red de minoristas y canales de distribución con volúmenes significativos y condiciones preferenciales.",
    color: "bg-brand-navy",
    bg: "bg-blue-50",
    border: "border-blue-100",
    textColor: "text-brand-navy",
    features: ["Compras en escala", "Almacenamiento centralizado", "Distribución eficiente"],
  },
  {
    icon: Truck,
    title: "Distribuidores",
    count: "80+",
    desc: "Red de distribución que garantiza la llegada de productos a todos los puntos de venta de la agrupación con eficiencia y puntualidad.",
    color: "bg-brand-gold",
    bg: "bg-yellow-50",
    border: "border-yellow-100",
    textColor: "text-amber-600",
    features: ["Logística coordinada", "Cobertura amplia", "Entregas programadas"],
  },
  {
    icon: Package,
    title: "Proveedores",
    count: "300+",
    desc: "Fabricantes y marcas líderes que negocian con la agrupación condiciones comerciales superiores, beneficiando a toda la red de socios.",
    color: "bg-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    textColor: "text-emerald-600",
    features: ["Acuerdos preferenciales", "Volúmenes garantizados", "Relaciones a largo plazo"],
  },
];

export default function NuestraRed() {
  return (
    <section
      id="nuestra-red"
      className="section-padding"
      style={{ background: "linear-gradient(180deg, #F5F5F7 0%, #ffffff 100%)" }}
    >
      <div className="container-custom">
        <div className="text-center mb-16">
          <SectionHeader
            tag="El Ecosistema"
            title="Una red integrada de negocios"
            subtitle="Conectamos todos los eslabones de la cadena retail argentina para crear sinergias que generan valor real en cada punto de la red."
            center
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categorias.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative bg-white rounded-3xl p-8 border ${cat.border} shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-default overflow-hidden`}
              >
                {/* Top accent */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl ${cat.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={28} className={cat.textColor} />
                </div>

                {/* Counter badge */}
                <div
                  className={`inline-block text-2xl font-display font-bold ${cat.textColor} mb-2`}
                >
                  {cat.count}
                </div>

                <h3 className="text-xl font-display font-bold text-brand-dark mb-3">
                  {cat.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{cat.desc}</p>

                <ul className="space-y-2">
                  {cat.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs text-gray-500"
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${cat.color}`} />
                      {feat}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-brand-dark text-white rounded-2xl px-8 py-5">
            <div className="w-10 h-10 rounded-xl bg-brand-red flex items-center justify-center flex-shrink-0">
              <ShoppingCart size={18} className="text-white" />
            </div>
            <span className="text-sm text-white/80">
              Somos la mayor red de colaboración empresaria del canal retail argentino
            </span>
            <span className="font-bold text-white">550+ integrantes</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
