import { FAQItem } from "../components/FAQItem";
import { FAQS } from "../data/faqs";

export const FAQ = () => (
  <section id="faq" className="py-16 md:py-28 bg-brand-blue-light">
    <div className="max-w-3xl mx-auto px-4 md:px-6">
      <div className="text-center mb-12 md:mb-16">
        <p className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-3">
          Common Questions
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight">
          FAQ
        </h2>
      </div>
      <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-brand-blue/10">
        {FAQS.map((faq, idx) => (
          <FAQItem key={idx} q={faq.q} a={faq.a} />
        ))}
      </div>
    </div>
  </section>
);
