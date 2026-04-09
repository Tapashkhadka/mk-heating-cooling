import { HeartHandshake, Wrench, Flame } from "lucide-react";
import { motion } from "motion/react";

const REASONS = [
  {
    icon: <HeartHandshake className="w-8 h-8" />,
    title: "Honest & Transparent",
    desc: "No hidden fees, no upselling. We give you a straightforward diagnosis and fair price — every time.",
    accent: "brand-blue",
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: "Expert Technicians",
    desc: "Our team is factory-trained and stays current on the latest HVAC technology. Your system is in skilled hands.",
    accent: "brand-red",
  },
  {
    icon: <Flame className="w-8 h-8" />,
    title: "Locally Owned",
    desc: "We live and work in this community. When you call MK, you get a neighbor who genuinely cares about your comfort.",
    accent: "brand-blue",
  },
];

export const WhyChooseUs = () => (
  <section className="py-16 md:py-28 bg-brand-blue-light">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
        <p className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-3">
          The MK Difference
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight mb-4">
          Why Choose MK?
        </h2>
        <p className="text-ink/50 text-base md:text-lg">
          We're not the biggest company — and that's our advantage.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {REASONS.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="text-center p-8 md:p-10 rounded-2xl bg-white border border-brand-blue/10 shadow-sm"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${
              item.accent === "brand-blue"
                ? "bg-brand-blue/10 text-brand-blue"
                : "bg-brand-red/10 text-brand-red"
            }`}>
              {item.icon}
            </div>
            <h3 className="text-xl font-display font-bold mb-3">
              {item.title}
            </h3>
            <p className="text-ink/50 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
