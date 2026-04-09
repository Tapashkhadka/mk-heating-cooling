import { Phone, Menu } from "lucide-react";
import { Logo } from "../components/Logo";
import { Button } from "../components/Button";
import { PHONE, PHONE_HREF, NAV_LINKS } from "../data/constants";

interface NavbarProps {
  scrolled: boolean;
  onMenuOpen: () => void;
  onBookingOpen: () => void;
}

export const Navbar = ({ scrolled, onMenuOpen, onBookingOpen }: NavbarProps) => (
  <nav
    className={`sticky top-0 z-50 transition-all duration-500 ${
      scrolled
        ? "bg-white/95 backdrop-blur-xl shadow-md py-3"
        : "bg-white shadow-sm py-4"
    }`}
  >
    <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
      <Logo />
      <div className="hidden lg:flex items-center gap-8">
        {NAV_LINKS.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium text-ink/60 hover:text-brand-blue transition-colors"
          >
            {item}
          </a>
        ))}
        <a
          href={PHONE_HREF}
          className="flex items-center gap-2 text-brand-red font-bold text-lg"
        >
          <Phone className="w-5 h-5" />
          {PHONE}
        </a>
        <Button
          variant="secondary"
          className="py-3 px-6 text-sm"
          onClick={onBookingOpen}
        >
          Free Estimate
        </Button>
      </div>
      <div className="lg:hidden flex items-center gap-3">
        <a
          href={PHONE_HREF}
          className="flex items-center gap-1.5 bg-brand-red text-white px-4 py-2.5 rounded-full text-sm font-bold"
        >
          <Phone className="w-4 h-4" />
          Call
        </a>
        <button className="p-2" onClick={onMenuOpen}>
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </div>
  </nav>
);
