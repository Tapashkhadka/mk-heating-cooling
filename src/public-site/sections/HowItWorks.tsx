import { motion } from "motion/react";
import { PHONE } from "../data/constants";

const STEPS = [
  {
    step: "01",
    title: "Call or Book Online",
    desc: `Give us a call at ${PHONE} or fill out our contact form. We'll get back to you fast.`,
    color: "text-brand-blue",
  },
  {
    step: "02",
    title: "We Diagnose",
    desc: "A certified technician visits your home, inspects your system, and gives you an honest assessment with clear pricing.",
    color: "text-brand-red",
  },
  {
    step: "03",
    title: "We Fix It Right",
    desc: "We complete the work on time, clean up, and make sure you're 100% satisfied before we leave.",
    color: "text-brand-blue",
  },
];

export const HowItWorks = () => (
  <section className="py-16 md:py-28 bg-gradient-to-br from-ink via-ink to-brand-blue-dark text-white">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
        <p className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-3">
          Simple Process
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight">
          How It Works
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        {STEPS.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15 }}
            viewport={{ once: true }}
            className="relative"
          >
            <p className={`text-6xl md:text-7xl font-display font-black mb-4 ${item.color} opacity-20`}>
              {item.step}
            </p>
            <h3 className="text-xl font-display font-bold mb-3">
              {item.title}
            </h3>
            <p className="text-white/50 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
