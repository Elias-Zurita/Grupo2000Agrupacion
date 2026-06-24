"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { estadisticas } from "@/data/socios";

const localidades = [
  { nombre: "Gran Buenos Aires", region: "GBA", x: "62%", y: "70%", principal: true },
  { nombre: "Tortuguitas", region: "Zona Norte", x: "60%", y: "66%", principal: true },
  { nombre: "Zárate", region: "Zona Norte", x: "63%", y: "62%", principal: false },
  { nombre: "Chacabuco", region: "Interior", x: "54%", y: "64%", principal: false },
  { nombre: "Mar del Plata", region: "Costa", x: "67%", y: "80%", principal: false },
  { nombre: "Rosario", region: "Santa Fe", x: "57%", y: "57%", principal: false },
  { nombre: "Córdoba", region: "Córdoba", x: "53%", y: "52%", principal: false },
  { nombre: "Bariloche", region: "Patagonia", x: "48%", y: "88%", principal: true },
  { nombre: "Mendoza", region: "Cuyo", x: "43%", y: "65%", principal: false },
  { nombre: "Tucumán", region: "NOA", x: "49%", y: "38%", principal: false },
];

export default function Cobertura() {
  return (
    <section
      id="cobertura"
      className="section-padding"
      style={{ background: "linear-gradient(180deg, #111827 0%, #1a2744 100%)" }}
    >
      <div className="container-custom">
        <div className="text-center mb-16">
          <SectionHeader
            tag="Presencia Nacional"
            title="Alcance en todo el territorio argentino"
            subtitle="Desde el Gran Buenos Aires hasta la Patagonia, nuestra red de socios cubre las principales regiones del país."
            center
            light
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 aspect-[3/4] max-w-md mx-auto">
              {/* SVG Argentina map outline */}
              <svg
                viewBox="0 0 400 580"
                className="w-full h-full p-4"
                style={{ filter: "drop-shadow(0 0 20px rgba(200,24,28,0.3))" }}
              >
                {/* Argentina simplified outline */}
                <path
                  d="M200,20 L240,30 L270,50 L290,80 L300,110 L295,140 L310,170 L320,200 L315,230
                     L300,250 L310,270 L305,300 L290,320 L285,350 L275,380 L260,410 L245,440
                     L230,465 L220,490 L215,510 L220,530 L215,545 L205,555 L195,545 L190,525
                     L185,500 L180,475 L170,450 L160,420 L150,390 L145,360 L140,330 L135,300
                     L130,270 L125,240 L130,210 L120,180 L115,150 L120,120 L130,90 L150,65
                     L170,45 L190,25 Z"
                  fill="rgba(255,255,255,0.05)"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1.5"
                />

                {/* Cities dots */}
                {localidades.map((loc) => {
                  const cx = (parseFloat(loc.x) / 100) * 400;
                  const cy = (parseFloat(loc.y) / 100) * 580;
                  return (
                    <g key={loc.nombre}>
                      {loc.principal ? (
                        <>
                          <circle cx={cx} cy={cy} r="10" fill="rgba(200,24,28,0.3)" />
                          <circle cx={cx} cy={cy} r="6" fill="#C8181C" />
                          <circle cx={cx} cy={cy} r="3" fill="white" />
                        </>
                      ) : (
                        <>
                          <circle cx={cx} cy={cy} r="5" fill="rgba(229,160,32,0.3)" />
                          <circle cx={cx} cy={cy} r="3" fill="#E5A020" />
                        </>
                      )}
                      <text
                        x={cx + 12}
                        y={cy + 4}
                        fill="rgba(255,255,255,0.7)"
                        fontSize="9"
                        fontFamily="Inter, sans-serif"
                      >
                        {loc.nombre}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs text-white/60">
                  <div className="w-3 h-3 rounded-full bg-brand-red" />
                  Sede / Presencia principal
                </div>
                <div className="flex items-center gap-2 text-xs text-white/60">
                  <div className="w-3 h-3 rounded-full bg-brand-gold" />
                  Presencia regional
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats + Locations */}
          <div>
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {estadisticas.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-300"
                >
                  <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                    <AnimatedCounter target={stat.valor} suffix={stat.sufijo} />
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Locations list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-white font-semibold mb-5 text-lg">Presencia destacada</h3>
              <div className="grid grid-cols-2 gap-3">
                {localidades.slice(0, 8).map((loc) => (
                  <div
                    key={loc.nombre}
                    className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 border border-white/10"
                  >
                    <MapPin
                      size={14}
                      className={loc.principal ? "text-brand-red" : "text-brand-gold"}
                    />
                    <div>
                      <div className="text-sm text-white font-medium">{loc.nombre}</div>
                      <div className="text-xs text-gray-500">{loc.region}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
