import { Phone, Mail, Clock, Zap } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF } from "../data/constants";

export const TopBar = () => (
  <div className="bg-brand-blue text-white relative z-[55]">
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between">
      <div className="flex items-center gap-4 md:gap-6 text-sm">
        <a
          href={PHONE_HREF}
          className="flex items-center gap-2 hover:text-white/80 transition-colors font-bold"
        >
          <Phone className="w-4 h-4" />
          {PHONE}
        </a>
        <a
          href={EMAIL_HREF}
          className="hidden sm:flex items-center gap-2 hover:text-white/80 transition-colors"
        >
          <Mail className="w-4 h-4" />
          {EMAIL}
        </a>
      </div>
      <div className="hidden md:flex items-center gap-6 text-sm text-white/70">
        <span className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Mon–Fri 8AM–5PM
        </span>
        <span className="flex items-center gap-1.5 bg-brand-red px-3 py-1 rounded-full text-white font-bold text-xs">
          <Zap className="w-3 h-3" />
          24/7 EMERGENCY
        </span>
      </div>
    </div>
  </div>
);
