import { Phone, Mail, X } from "lucide-react";
import { motion } from "motion/react";
import { Logo } from "../components/Logo";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, NAV_LINKS } from "../data/constants";

interface MobileMenuProps {
  onClose: () => void;
}

export const MobileMenu = ({ onClose }: MobileMenuProps) => (
  <motion.div
    initial={{ opacity: 0, x: "100%" }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: "100%" }}
    className="fixed inset-0 z-[60] bg-white p-6 md:p-8 flex flex-col"
  >
    <div className="flex justify-between items-center mb-10">
      <Logo />
      <button onClick={onClose}>
        <X className="w-8 h-8" />
      </button>
    </div>
    <div className="flex flex-col gap-6">
      {NAV_LINKS.map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          onClick={onClose}
          className="text-3xl font-display font-bold tracking-tight"
        >
          {item}
        </a>
      ))}
    </div>
    <div className="mt-auto pt-8 border-t border-ink/10 space-y-4">
      <a
        href={PHONE_HREF}
        className="flex items-center gap-3 bg-brand-red text-white px-6 py-4 rounded-2xl text-xl font-bold justify-center"
      >
        <Phone className="w-6 h-6" />
        {PHONE}
      </a>
      <a
        href={EMAIL_HREF}
        className="flex items-center gap-3 text-ink/60 justify-center"
      >
        <Mail className="w-5 h-5" />
        {EMAIL}
      </a>
    </div>
  </motion.div>
);
