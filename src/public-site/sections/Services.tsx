import { motion } from "motion/react";
import { SERVICES } from "../data/services";

export const Services = () => (
  <section id="services" className="py-16 md:py-28 bg-white">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
        <p className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-3">
          What We Do
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight mb-4">
          Our Services
        </h2>
        <p className="text-ink/50 text-base md:text-lg">
          From heating and cooling to geothermal and water heaters — we
          handle it all with expert care.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {SERVICES.map((service, idx) => {
          const isHeating = service.category === "Heating";
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              viewport={{ once: true }}
              className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-ink/5 ${isHeating ? "hover:border-brand-red/30" : "hover:border-brand-blue/30"}`}
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={`${service.title} — professional HVAC service by MK Heating & Cooling`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  width={800}
                  height={400}
                />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-white text-xs font-bold ${isHeating ? "bg-brand-red" : "bg-brand-blue"}`}>
                  {service.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isHeating ? "bg-brand-red/5 text-brand-red" : "bg-brand-blue/5 text-brand-blue"}`}>
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl font-display font-bold mb-2">
                  {service.title}
                </h3>
                <p className="text-ink/50 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
