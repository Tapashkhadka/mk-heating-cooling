import { useState, useEffect, lazy, Suspense } from "react";
import { Phone } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { PHONE, PHONE_HREF } from "./data/constants";
import { BookingForm } from "./components/BookingForm";

// Above-the-fold sections (loaded immediately)
import { TopBar } from "./sections/TopBar";
import { Navbar } from "./sections/Navbar";
import { MobileMenu } from "./sections/MobileMenu";
import { Hero } from "./sections/Hero";
import { TrustBar } from "./sections/TrustBar";

// Below-the-fold sections (lazy loaded)
const Services = lazy(() => import("./sections/Services").then(m => ({ default: m.Services })));
const WhyChooseUs = lazy(() => import("./sections/WhyChooseUs").then(m => ({ default: m.WhyChooseUs })));
const HowItWorks = lazy(() => import("./sections/HowItWorks").then(m => ({ default: m.HowItWorks })));
const About = lazy(() => import("./sections/About").then(m => ({ default: m.About })));
const Reviews = lazy(() => import("./sections/Reviews").then(m => ({ default: m.Reviews })));
const ServiceArea = lazy(() => import("./sections/ServiceArea").then(m => ({ default: m.ServiceArea })));
const SpecialOffer = lazy(() => import("./sections/SpecialOffer").then(m => ({ default: m.SpecialOffer })));
const FAQ = lazy(() => import("./sections/FAQ").then(m => ({ default: m.FAQ })));
const Contact = lazy(() => import("./sections/Contact").then(m => ({ default: m.Contact })));
const Footer = lazy(() => import("./sections/Footer").then(m => ({ default: m.Footer })));

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans">
      <TopBar />
      <Navbar
        scrolled={scrolled}
        onMenuOpen={() => setIsMenuOpen(true)}
        onBookingOpen={() => setIsBookingModalOpen(true)}
      />

      <AnimatePresence>
        {isMenuOpen && <MobileMenu onClose={() => setIsMenuOpen(false)} />}
      </AnimatePresence>

      <Hero onBookingOpen={() => setIsBookingModalOpen(true)} />
      <TrustBar />

      <Suspense fallback={null}>
        <Services />
        <WhyChooseUs />
        <HowItWorks />
        <About />
        <Reviews />
        <ServiceArea />
        <SpecialOffer onBookingOpen={() => setIsBookingModalOpen(true)} />
        <FAQ />
        <Contact />
        <Footer />
      </Suspense>

      {/* Floating Call Button (Mobile) */}
      <a
        href={PHONE_HREF}
        className="lg:hidden fixed bottom-5 right-4 z-40 flex items-center gap-2 bg-brand-red text-white px-5 py-3.5 rounded-full shadow-2xl shadow-brand-red/30 font-bold text-sm active:scale-95 transition-transform"
      >
        <Phone className="w-5 h-5" />
        {PHONE}
      </a>

      {/* Booking Modal */}
      <AnimatePresence>
        {isBookingModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingModalOpen(false)}
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 md:p-10">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-brand-red font-bold uppercase tracking-widest text-[10px] mb-1">
                      Free Estimate
                    </p>
                    <h2 className="text-2xl md:text-3xl font-display font-black tracking-tight">
                      Book a Service
                    </h2>
                  </div>
                  <button
                    onClick={() => setIsBookingModalOpen(false)}
                    className="p-2 hover:bg-paper rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <BookingForm
                  onSuccess={() =>
                    setTimeout(() => setIsBookingModalOpen(false), 2000)
                  }
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
