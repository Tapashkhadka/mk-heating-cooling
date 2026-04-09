import { Award, Users, ShieldCheck, Clock } from "lucide-react";

const STATS = [
  { icon: <Award className="w-7 h-7" />, value: "15+", label: "Years Experience", color: "text-brand-red bg-brand-red/5" },
  { icon: <Users className="w-7 h-7" />, value: "2,500+", label: "Happy Customers", color: "text-brand-blue bg-brand-blue/5" },
  { icon: <ShieldCheck className="w-7 h-7" />, value: "Licensed", label: "& Fully Insured", color: "text-brand-red bg-brand-red/5" },
  { icon: <Clock className="w-7 h-7" />, value: "< 2hr", label: "Emergency Response", color: "text-brand-blue bg-brand-blue/5" },
];

export const TrustBar = () => (
  <section className="border-y border-brand-blue/10 py-8 md:py-10 bg-white">
    <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
      {STATS.map((stat, idx) => (
        <div key={idx} className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
            {stat.icon}
          </div>
          <div>
            <p className="text-xl md:text-2xl font-display font-black">
              {stat.value}
            </p>
            <p className="text-xs uppercase font-bold tracking-wider text-ink/40">
              {stat.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>
);
