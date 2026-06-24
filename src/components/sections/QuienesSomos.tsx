"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { CheckCircle2 } from "lucide-react";

const timelineItems = [
  {
    year: "1987",
    title: "Fundación",
    desc: "Gabriel Rosica lidera la creación de la Asociación de Colaboración Empresaria en Tortuguitas, Buenos Aires, uniendo los primeros supermercados bajo una visión compartida de crecimiento.",
  },
  {
    year: "1995",
    title: "Expansión Regional",
    desc: "La agrupación consolida su presencia en el Gran Buenos Aires, sumando mayoristas y distribuidores que amplían el poder de negociación colectiva del grupo.",
  },
  {
    year: "2003",
    title: "Lanzamiento Super 2000",
    desc: "Nace la marca Super 2000, identidad unificadora de los supermercados asociados que potencia el reconocimiento de marca frente al consumidor final en toda la región.",
  },
  {
    year: "2010",
    title: "Alcance Nacional",
    desc: "Grupo 2000 trasciende el Gran Buenos Aires y expande su red a provincias como Río Negro, Córdoba y Santa Fe, consolidando una presencia verdaderamente nacional.",
  },
  {
    year: "2018",
    title: "Transformación Digital",
    desc: "Incorporación de herramientas tecnológicas para la gestión de compras conjuntas, trazabilidad logística y análisis de datos del sector retail.",
  },
  {
    year: "2024",
    title: "Liderazgo y Futuro",
    desc: "Con más de 200 empresas vinculadas y 30 sucursales, Grupo 2000 lidera el segmento de agrupaciones de compras en Argentina con visión de crecimiento sostenible.",
  },
];

const valores = [
  "Colaboración estratégica entre socios",
  "Transparencia y confianza mutua",
  "Innovación en procesos comerciales",
  "Compromiso con el crecimiento regional",
  "Eficiencia en la gestión logística",
  "Fortaleza en la negociación conjunta",
];

export default function QuienesSomos() {
  return (
    <section id="quienes-somos" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div>
            <SectionHeader
              tag="Nuestra Historia"
              title="Una visión compartida desde 1987"
              subtitle="Nacimos con la convicción de que la unión hace la fuerza. Hoy somos la red de colaboración empresaria más consolidada del retail argentino."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 space-y-4"
            >
              <p className="text-gray-600 leading-relaxed">
                Grupo 2000 Agrupación es una{" "}
                <strong className="text-brand-dark">Asociación de Colaboración Empresaria (ACE)</strong>{" "}
                que desde su fundación en 1987 trabaja para potenciar la competitividad de
                supermercados, mayoristas y distribuidores argentinos a través de acciones conjuntas.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Bajo la presidencia de <strong className="text-brand-dark">Gabriel Rosica</strong>,
                la organización ha construido una red sólida que genera economías de escala,
                mejores condiciones comerciales con proveedores y un ecosistema de crecimiento
                compartido en todo el país.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {valores.map((v) => (
                <div key={v} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-brand-red mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{v}</span>
                </div>
              ))}
            </motion.div>

            {/* Destacado institucional */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 bg-gradient-to-br from-brand-dark to-brand-navy rounded-2xl p-8 text-white"
            >
              <blockquote className="text-lg font-medium leading-relaxed text-white/90 italic">
                &ldquo;Nuestra misión es clara: generar las condiciones para que cada empresa
                socia pueda crecer, ser más competitiva y brindar un mejor servicio a sus
                comunidades.&rdquo;
              </blockquote>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center font-bold text-white">
                  GR
                </div>
                <div>
                  <div className="font-semibold text-white">Gabriel Rosica</div>
                  <div className="text-sm text-white/50">Presidente — Grupo 2000 Agrupación</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Vertical line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-200" />

              <div className="space-y-8">
                {timelineItems.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative flex gap-6 pl-6"
                  >
                    {/* Dot */}
                    <div className="absolute left-[26px] top-3 w-4 h-4 rounded-full bg-brand-red border-4 border-white shadow-md -translate-x-1/2" />

                    <div className="flex-1 pl-6">
                      <div className="inline-block bg-brand-red/10 text-brand-red font-bold text-xs px-3 py-1 rounded-full mb-2">
                        {item.year}
                      </div>
                      <h3 className="font-display font-semibold text-brand-dark text-lg mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
