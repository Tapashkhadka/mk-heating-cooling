import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "../components/Button";
import { PHONE, PHONE_HREF, SERVICE_AREAS } from "../data/constants";

export const ServiceArea = () => (
  <section className="py-16 md:py-28 bg-paper">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="bg-ink rounded-2xl md:rounded-3xl overflow-hidden">
        <div className="grid md:grid-cols-2">
          {/* Image side */}
          <div className="h-64 md:h-auto">
            <img
              src="/van-2.jpg"
              alt="MK Heating & Cooling van on location serving central Pennsylvania"
              loading="lazy"
              className="w-full h-full object-cover"
              width={800}
              height={600}
            />
          </div>
          {/* Content side */}
          <div className="p-8 md:p-14 text-white text-center md:text-left flex flex-col justify-center">
            <MapPin className="w-10 h-10 text-brand-red mb-5 mx-auto md:mx-0" />
            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight mb-4">
              Serving Central PA & Beyond
            </h2>
            <p className="text-white/50 max-w-lg mb-8">
              Based in Lancaster County, we proudly serve the surrounding
              counties — and take on special projects anywhere, including
              out-of-state.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm font-medium"
                >
                  {area}
                </span>
              ))}
            </div>
            <p className="text-white/30 text-sm mb-8 flex items-center justify-center md:justify-start gap-2">
              <ArrowUpRight className="w-4 h-4" />
              Special projects accepted nationwide
            </p>
            <a href={PHONE_HREF} className="mx-auto md:mx-0">
              <Button variant="primary">
                <Phone className="w-5 h-5" />
                Call {PHONE}
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);
