"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle2, Building2, User, Briefcase } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

interface FormData {
  nombre: string;
  empresa: string;
  cargo: string;
  email: string;
  telefono: string;
  mensaje: string;
}

const initialForm: FormData = {
  nombre: "",
  empresa: "",
  cargo: "",
  email: "",
  telefono: "",
  mensaje: "",
};

export default function Contacto() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red transition-all duration-200 text-sm";

  return (
    <section id="contacto" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <SectionHeader
            tag="Sumate a la Red"
            title="¿Querés ser parte de Grupo 2000?"
            subtitle="Completá el formulario y un representante de nuestra agrupación se comunicará con vos a la brevedad."
            center
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Info cards */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl p-8 text-white"
              style={{ background: "linear-gradient(135deg, #111827 0%, #1a2744 100%)" }}
            >
              <h3 className="font-display font-bold text-xl mb-6">Información de contacto</h3>
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    label: "Dirección",
                    value: "Tortuguitas, Buenos Aires, Argentina",
                  },
                  { icon: Phone, label: "Teléfono", value: "+54 11 0000-0000" },
                  { icon: Mail, label: "Email", value: "contacto@grupo2000.com.ar" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-red flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-white/50 mb-0.5">{label}</div>
                      <div className="text-sm text-white">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
            >
              {/* Embedded map placeholder */}
              <div
                className="w-full h-52 bg-gray-100 flex items-center justify-center relative"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              >
                <div className="text-center">
                  <MapPin size={36} className="text-brand-red mx-auto mb-2" />
                  <p className="text-sm text-gray-500 font-medium">Tortuguitas, Buenos Aires</p>
                  <p className="text-xs text-gray-400 mt-1">Provincia de Buenos Aires, Argentina</p>
                </div>
              </div>
              <div className="p-4 bg-white">
                <p className="text-xs text-gray-400 text-center">
                  Zona Norte del Gran Buenos Aires · Acceso Norte km 36
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-brand-red/5 border border-brand-red/15 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
                <span className="text-sm font-semibold text-brand-red">Atención personalizada</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Nuestro equipo comercial responde en menos de 24 horas hábiles. Estamos listos
                para analizar tu caso y ofrecerte la mejor propuesta de incorporación.
              </p>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-white rounded-3xl border border-gray-100 shadow-xl p-8 md:p-10"
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6"
                >
                  <CheckCircle2 size={40} className="text-green-600" />
                </motion.div>
                <h3 className="text-2xl font-display font-bold text-brand-dark mb-3">
                  ¡Mensaje enviado!
                </h3>
                <p className="text-gray-500 mb-8 max-w-sm">
                  Recibimos tu consulta. Un representante de Grupo 2000 se comunicará con vos en
                  las próximas 24 horas hábiles.
                </p>
                <button
                  onClick={() => { setSent(false); setForm(initialForm); }}
                  className="btn-outline"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                      Nombre completo *
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                        placeholder="Juan Pérez"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                      Empresa *
                    </label>
                    <div className="relative">
                      <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="empresa"
                        value={form.empresa}
                        onChange={handleChange}
                        required
                        placeholder="Supermercado El Ahorro"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                      Cargo
                    </label>
                    <div className="relative">
                      <Briefcase size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="cargo"
                        value={form.cargo}
                        onChange={handleChange}
                        placeholder="Director / Gerente"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                      Teléfono
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        name="telefono"
                        value={form.telefono}
                        onChange={handleChange}
                        placeholder="+54 11 0000-0000"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="juan@empresa.com.ar"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                    Mensaje *
                  </label>
                  <textarea
                    name="mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Contanos sobre tu empresa y por qué te interesa sumarte a Grupo 2000..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-brand-red text-white font-semibold py-4 rounded-xl hover:bg-brand-redDark transition-all duration-300 shadow-lg hover:shadow-brand-red/40 hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Enviar mensaje
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  Al enviar este formulario aceptás que nos comuniquemos con vos en relación a tu
                  consulta sobre Grupo 2000 Agrupación.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
