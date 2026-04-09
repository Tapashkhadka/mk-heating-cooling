import { Phone, ArrowUpRight, ShieldCheck, CheckCircle2, Clock } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../components/Button";
import { PHONE, PHONE_HREF } from "../data/constants";

interface HeroProps {
  onBookingOpen: () => void;
}

export const Hero = ({ onBookingOpen }: HeroProps) => (
  <section className="relative pt-10 pb-12 md:pt-20 md:pb-28 overflow-hidden bg-gradient-to-br from-brand-blue-light via-white to-white">
    <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-widest mb-6">
          <ShieldCheck className="w-4 h-4" />
          Licensed & Insured HVAC Pros
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-black leading-[0.95] tracking-tight mb-6">
          Your Comfort
          <br />
          Is Our <span className="bg-gradient-to-r from-brand-red to-brand-blue bg-clip-text text-transparent">Business.</span>
        </h1>
        <p className="text-base md:text-lg text-ink/60 max-w-lg leading-relaxed mb-8">
          MK Heating & Cooling provides expert HVAC installation, repair,
          and maintenance for homes and businesses across Lancaster and
          central Pennsylvania — plus special projects nationwide. <strong>Free estimates. Fair pricing. Guaranteed work.</strong>
        </p>
        <div className="flex flex-wrap gap-3 mb-8">
          <a href={PHONE_HREF}>
            <Button variant="primary">
              <Phone className="w-5 h-5" />
              {PHONE}
            </Button>
          </a>
          <Button variant="secondary" onClick={onBookingOpen}>
            Get Free Estimate
            <ArrowUpRight className="w-5 h-5" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/50">
          {[
            { text: "Free Estimates", color: "text-brand-blue" },
            { text: "24/7 Emergency", color: "text-brand-red" },
            { text: "15+ Years Experience", color: "text-brand-blue" },
          ].map((item) => (
            <span key={item.text} className="flex items-center gap-1.5">
              <CheckCircle2 className={`w-4 h-4 ${item.color}`} />
              {item.text}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative hidden md:block"
      >
        <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl ring-4 ring-brand-blue/10">
          <img
            src="/van-1.jpg"
            alt="MK Heating & Cooling service van parked outside a residential home in Lancaster PA"
            className="w-full h-full object-cover"
            width={800}
            height={1000}
          />
        </div>
        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-brand-blue/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-ink/40 uppercase font-bold tracking-widest">
                Available
              </p>
              <p className="font-bold text-lg">24/7 Emergency</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);
