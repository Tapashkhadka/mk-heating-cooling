import { Phone } from "lucide-react";
import { Logo } from "../components/Logo";
import { PHONE, PHONE_HREF, LICENSE, NAV_LINKS } from "../data/constants";
import { SERVICES } from "../data/services";

export const Footer = () => (
  <footer className="bg-gradient-to-b from-ink to-brand-blue-dark text-white pt-16 md:pt-24 pb-10">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
        <div className="sm:col-span-2">
          <div className="bg-white rounded-xl px-4 py-3 inline-block mb-6">
            <Logo />
          </div>
          <p className="text-white/40 max-w-sm leading-relaxed mb-2">
            Your local HVAC experts. Quality you can feel, service you can
            trust. Serving Lancaster and central PA — special projects nationwide.
          </p>
          <p className="text-white/30 text-sm mb-6">{LICENSE}</p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 bg-brand-red text-white px-5 py-3 rounded-full font-bold hover:bg-brand-red/90 transition-colors"
          >
            <Phone className="w-5 h-5" />
            {PHONE}
          </a>
        </div>
        <div>
          <p className="font-bold mb-6 text-sm uppercase tracking-widest text-brand-blue">
            Quick Links
          </p>
          <ul className="space-y-3">
            {NAV_LINKS.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold mb-6 text-sm uppercase tracking-widest text-brand-blue">
            Services
          </p>
          <ul className="space-y-3 text-white/60">
            {SERVICES.map((s) => (
              <li key={s.id}>{s.title}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/30 text-sm">
          © {new Date().getFullYear()} MK Heating & Cooling, LLC. All rights
          reserved.
        </p>
        <span className="text-sm text-white/30">License #PA132050</span>
      </div>
    </div>
  </footer>
);
