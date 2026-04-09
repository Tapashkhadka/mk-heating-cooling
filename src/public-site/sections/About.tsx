import { CheckCircle2 } from "lucide-react";

const STRENGTHS = [
  "Residential & Commercial",
  "Licensed & Fully Insured",
  "All Major Brands",
  "Energy Efficiency Experts",
  "Transparent Pricing",
  "Satisfaction Guaranteed",
];

export const About = () => (
  <section id="about" className="py-16 md:py-28 bg-paper">
    <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
      <div className="relative">
        <div className="aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl ring-4 ring-brand-blue/10">
          <img
            src="/van-3.jpg"
            alt="MK Heating & Cooling branded service van ready for HVAC service call"
            loading="lazy"
            className="w-full h-full object-cover"
            width={1200}
            height={900}
          />
        </div>
        <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-brand-blue to-brand-blue-dark rounded-full flex items-center justify-center text-center p-4 rotate-12 shadow-xl">
          <p className="text-[10px] md:text-xs font-bold leading-tight text-white">
            100% SATISFACTION GUARANTEED
          </p>
        </div>
      </div>

      <div>
        <p className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-4">
          About MK
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight mb-6">
          Built on Trust,
          <br />
          Driven by <span className="text-brand-blue">Quality.</span>
        </h2>
        <div className="space-y-4 text-ink/60 leading-relaxed">
          <p>
            MK Heating & Cooling, LLC is a locally owned and operated HVAC
            company based in Lancaster County, serving central Pennsylvania
            and beyond. With over 15 years of experience, we specialize in
            residential and light commercial heating, cooling, and geothermal
            systems — and take on special projects nationwide.
          </p>
          <p>
            We believe in doing things right — honest recommendations,
            quality work, and standing behind every job. Your comfort is
            our reputation.
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
          {STRENGTHS.map((item, idx) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className={`w-5 h-5 shrink-0 ${idx % 2 === 0 ? "text-brand-blue" : "text-brand-red"}`} />
              <span className="font-medium text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
