import { Phone, ArrowUpRight, Zap } from "lucide-react";
import { PHONE, PHONE_HREF } from "../data/constants";

interface SpecialOfferProps {
  onBookingOpen: () => void;
}

export const SpecialOffer = ({ onBookingOpen }: SpecialOfferProps) => (
  <section className="py-16 md:py-20 bg-gradient-to-r from-brand-blue to-brand-blue-dark text-white">
    <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
      <Zap className="w-10 h-10 mx-auto mb-4 opacity-80" />
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-black tracking-tight mb-4">
        Get a FREE Estimate Today
      </h2>
      <p className="text-white/80 max-w-lg mx-auto mb-8 text-base md:text-lg">
        Thinking about a new system? We'll come to your home, assess your
        needs, and give you an honest quote — no pressure, no obligation.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <a href={PHONE_HREF}>
          <button className="px-8 py-4 rounded-full font-semibold bg-brand-red text-white hover:bg-brand-red/90 shadow-lg shadow-brand-red/30 transition-all flex items-center gap-2 active:scale-95">
            <Phone className="w-5 h-5" />
            {PHONE}
          </button>
        </a>
        <button
          onClick={onBookingOpen}
          className="px-8 py-4 rounded-full font-semibold border-2 border-white/30 hover:bg-white/10 transition-all flex items-center gap-2 active:scale-95"
        >
          Book Online
          <ArrowUpRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  </section>
);
