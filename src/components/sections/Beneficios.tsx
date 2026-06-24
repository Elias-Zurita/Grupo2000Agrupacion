"use client";

import { motion } from "framer-motion";
import {
  DollarSign,
  Handshake,
  BarChart3,
  Network,
  Megaphone,
  Award,
  Route,
  Leaf,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const beneficios = [
  {
    icon: DollarSign,
    title: "Mayor Poder de Negociación",
    desc: "La escala de la agrupación nos permite negociar condiciones comerciales que ninguna empresa podría obtener de manera individual.",
    highlight: "Hasta 35% de ahorro",
  },
  {
    icon: Handshake,
    title: "Mejores Acuerdos Comerciales",
    desc: "Acceso a contratos preferenciales con los principales fabricantes y proveedores del mercado argentino.",
    highlight: "300+ proveedores",
  },
  {
    icon: BarChart3,
    title: "Economía de Escala",
    desc: "Las compras conjuntas permiten alcanzar volúmenes que habilitan precios y condiciones inalcanzables de manera individual.",
    highlight: "Volumen colectivo",
  },
  {
    icon: Network,
    title: "Red de Contactos",
    desc: "Pertenecer a la agrupación significa acceder a una red de 200+ empresas con experiencias, conocimientos y oportunidades de negocio compartidas.",
    highlight: "200+ empresas",
  },
  {
    icon: Megaphone,
    title: "Acciones Conjuntas",
    desc: "Campañas de marketing, promociones coordinadas y acciones comerciales diseñadas para impactar en todo el territorio con mayor efectividad.",
    highlight: "Impacto nacional",
  },
  {
    icon: Award,
    title: "Fortalecimiento de Marca",
    desc: "La identidad compartida Super 2000 genera reconocimiento y confianza en el consumidor, diferenciando a los socios en sus mercados locales.",
    highlight: "Marca Super 2000",
  },
  {
    icon: Route,
    title: "Optimización Logística",
    desc: "Rutas, almacenamiento y distribución coordinados que reducen costos operativos y tiempos de entrega para toda la red.",
    highlight: "23% menos costo",
  },
  {
    icon: Leaf,
    title: "Crecimiento Sustentable",
    desc: "Un modelo de crecimiento que respeta los equilibrios del ecosistema de negocios, fomentando relaciones a largo plazo y rentabilidad sostenida.",
    highlight: "Largo plazo",
  },
];

export default function Beneficios() {
  return (
    <section id="beneficios" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Sticky left */}
          <div className="lg:col-span-2 lg:sticky lg:top-32">
            <SectionHeader
              tag="Ventajas Competitivas"
              title="¿Por qué sumarte a Grupo 2000?"
              subtitle="Cada socio que se integra a nuestra red accede a un conjunto de ventajas que transforman su capacidad competitiva en el mercado."
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 rounded-3xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #C8181C 0%, #7f1212 100%)",
              }}
            >
              <div className="p-8">
                <div className="text-5xl font-display font-bold text-white mb-2">35+</div>
                <div className="text-white/70 text-sm mb-6">años generando valor real</div>
                <div className="space-y-3">
                  {[
                    "Sin cuotas de entrada onerosas",
                    "Soporte comercial permanente",
                    "Acceso inmediato a toda la red",
                    "Resultados desde el primer mes",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-white/80">
                      <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right grid */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {beneficios.map((ben, i) => {
              const Icon = ben.icon;
              return (
                <motion.div
                  key={ben.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group bg-gray-50 hover:bg-brand-dark rounded-2xl p-6 transition-all duration-400 cursor-default border border-gray-100 hover:border-brand-dark hover:shadow-xl"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-red/10 group-hover:bg-brand-red flex items-center justify-center transition-colors duration-300">
                      <Icon
                        size={22}
                        className="text-brand-red group-hover:text-white transition-colors duration-300"
                      />
                    </div>
                    <span className="text-xs font-semibold text-brand-red group-hover:text-brand-gold bg-brand-red/10 group-hover:bg-brand-gold/20 px-3 py-1 rounded-full transition-all duration-300">
                      {ben.highlight}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-brand-dark group-hover:text-white text-base mb-2 transition-colors duration-300">
                    {ben.title}
                  </h3>
                  <p className="text-gray-500 group-hover:text-gray-300 text-sm leading-relaxed transition-colors duration-300">
                    {ben.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
