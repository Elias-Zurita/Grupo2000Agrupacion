"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const galeriaItems = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop",
    alt: "Jornada anual de socios Grupo 2000",
    categoria: "Eventos",
    cols: 2,
    rows: 2,
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    alt: "Reunión de directorio",
    categoria: "Reuniones",
    cols: 1,
    rows: 1,
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
    alt: "Acuerdo con proveedor líder",
    categoria: "Acuerdos",
    cols: 1,
    rows: 1,
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1587019158091-1a103c5dd17f?w=600&h=800&fit=crop",
    alt: "Inauguración nueva sucursal Super 2000",
    categoria: "Inauguraciones",
    cols: 1,
    rows: 2,
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&h=500&fit=crop",
    alt: "Feria de proveedores 2025",
    categoria: "Ferias",
    cols: 2,
    rows: 1,
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&h=500&fit=crop",
    alt: "Cena de aniversario institucional",
    categoria: "Eventos",
    cols: 1,
    rows: 1,
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&h=400&fit=crop",
    alt: "Capacitación en gestión de supermercados",
    categoria: "Capacitación",
    cols: 1,
    rows: 1,
  },
];

const categorias = ["Todos", "Eventos", "Reuniones", "Inauguraciones", "Ferias", "Capacitación"];

export default function Galeria() {
  const [filtro, setFiltro] = useState("Todos");
  const [selected, setSelected] = useState<(typeof galeriaItems)[0] | null>(null);

  const filtered =
    filtro === "Todos" ? galeriaItems : galeriaItems.filter((g) => g.categoria === filtro);

  return (
    <section
      id="galeria"
      className="section-padding"
      style={{ background: "#F5F5F7" }}
    >
      <div className="container-custom">
        <div className="text-center mb-12">
          <SectionHeader
            tag="Galería"
            title="Momentos institucionales"
            subtitle="Imágenes de los eventos, reuniones e inauguraciones que marcan la historia de Grupo 2000."
            center
          />
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setFiltro(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filtro === cat
                  ? "bg-brand-red text-white shadow-lg shadow-brand-red/30"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="break-inside-avoid group relative cursor-pointer rounded-2xl overflow-hidden shadow-sm"
              onClick={() => setSelected(item)}
            >
              <div
                className="relative w-full"
                style={{ aspectRatio: item.cols === 2 ? "16/10" : item.rows === 2 ? "3/4" : "4/3" }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs font-semibold text-brand-gold bg-brand-gold/20 px-2 py-0.5 rounded-full">
                    {item.categoria}
                  </span>
                  <p className="text-white text-sm font-medium mt-1">{item.alt}</p>
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn size={14} className="text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="relative max-w-4xl w-full max-h-[85vh] rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected.src}
              alt={selected.alt}
              width={1200}
              height={800}
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-brand-red transition-colors"
            >
              <X size={20} />
            </button>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <span className="text-xs font-semibold text-brand-gold">{selected.categoria}</span>
              <p className="text-white font-medium mt-1">{selected.alt}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
