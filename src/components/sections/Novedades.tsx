"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight, Tag } from "lucide-react";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { noticias } from "@/data/noticias";

const categoryColors: Record<string, string> = {
  "Acuerdos Comerciales": "bg-blue-100 text-blue-700",
  Expansión: "bg-green-100 text-green-700",
  Capacitación: "bg-purple-100 text-purple-700",
  Marketing: "bg-pink-100 text-pink-700",
  Institucional: "bg-brand-red/10 text-brand-red",
  Logística: "bg-orange-100 text-orange-700",
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" });
}

export default function Novedades() {
  const [featured, ...rest] = noticias;

  return (
    <section id="novedades" className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeader
            tag="Blog Institucional"
            title="Novedades y Actualidad"
            subtitle="Mantente informado sobre los últimos acuerdos, expansiones y actividades de la agrupación."
          />
          <button className="btn-outline whitespace-nowrap self-start md:self-auto flex-shrink-0">
            Ver todas
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Featured */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 group cursor-pointer"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[16/9] mb-6">
              <Image
                src={featured.imagen}
                alt={featured.titulo}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span
                  className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3 ${
                    categoryColors[featured.categoria] ?? "bg-gray-100 text-gray-700"
                  }`}
                >
                  {featured.categoria}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-bold text-white leading-tight group-hover:text-brand-gold transition-colors">
                  {featured.titulo}
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400 mb-3">
              <Calendar size={14} />
              <span>{formatDate(featured.fecha)}</span>
            </div>
            <p className="text-gray-600 leading-relaxed">{featured.resumen}</p>
            <button className="mt-4 flex items-center gap-2 text-brand-red font-semibold text-sm hover:gap-3 transition-all">
              Leer más <ArrowRight size={14} />
            </button>
          </motion.article>

          {/* Secondary articles */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {rest.slice(0, 4).map((noticia, i) => (
              <motion.article
                key={noticia.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex gap-4 cursor-pointer hover:bg-gray-50 rounded-2xl p-3 -mx-3 transition-colors"
              >
                <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden">
                  <Image
                    src={noticia.imagen}
                    alt={noticia.titulo}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-1 ${
                      categoryColors[noticia.categoria] ?? "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {noticia.categoria}
                  </span>
                  <h4 className="text-sm font-semibold text-brand-dark group-hover:text-brand-red transition-colors leading-snug line-clamp-2">
                    {noticia.titulo}
                  </h4>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                    <Calendar size={11} />
                    <span>{formatDate(noticia.fecha)}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
