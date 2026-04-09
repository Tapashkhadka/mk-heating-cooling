import React, { useState } from "react";
import { Phone, Mail, Clock } from "lucide-react";
import { Button } from "../components/Button";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF } from "../data/constants";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateField = (name: string, value: string) => {
    let error = "";
    if (!value.trim()) {
      error = "This field is required";
    } else if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = "Invalid email format";
    } else if (
      name === "phone" &&
      !/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(value)
    ) {
      error = "Invalid phone format";
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
    return error;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = {
      name: validateField("name", formData.name),
      phone: validateField("phone", formData.phone),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    };
    if (Object.values(newErrors).some((err) => err !== "")) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/xnqkvnzp", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...formData,
          _subject: `New Contact Form Message from ${formData.name}`,
        }),
      });
      if (!response.ok) throw new Error("Submission failed");
      setIsSuccess(true);
      setFormData({ name: "", phone: "", email: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch {
      setErrors((prev) => ({ ...prev, name: "Something went wrong. Please call us directly." }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-28 bg-paper">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <p className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-ink/50">
            Call us, email us, or fill out the form below. We'll get back to
            you quickly.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-12">
          <a
            href={PHONE_HREF}
            className="group p-6 md:p-8 rounded-2xl bg-white border border-ink/5 hover:border-brand-red transition-all shadow-sm hover:shadow-lg text-center"
          >
            <Phone className="w-8 h-8 text-brand-red mb-4 mx-auto group-hover:scale-110 transition-transform" />
            <p className="text-xs uppercase font-bold tracking-widest text-ink/40 mb-1">Call Us</p>
            <p className="text-lg md:text-xl font-bold">{PHONE}</p>
          </a>
          <a
            href={EMAIL_HREF}
            className="group p-4 md:p-8 rounded-2xl bg-white border border-ink/5 hover:border-brand-blue transition-all shadow-sm hover:shadow-lg text-center overflow-hidden"
          >
            <Mail className="w-8 h-8 text-brand-blue mb-4 mx-auto group-hover:scale-110 transition-transform" />
            <p className="text-xs uppercase font-bold tracking-widest text-ink/40 mb-1">Email Us</p>
            <p className="text-xs sm:text-base md:text-xl font-bold truncate">{EMAIL}</p>
          </a>
          <div className="p-6 md:p-8 rounded-2xl bg-white border border-ink/5 text-center">
            <Clock className="w-8 h-8 text-ink/30 mb-4 mx-auto" />
            <p className="text-xs uppercase font-bold tracking-widest text-ink/40 mb-1">Business Hours</p>
            <p className="text-lg md:text-xl font-bold">Mon–Fri 8AM–5PM</p>
            <p className="text-sm text-brand-red font-semibold mt-1">24/7 Emergency Available</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 md:p-10 rounded-2xl md:rounded-3xl shadow-xl border border-ink/5"
        >
          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-5 py-3.5 rounded-xl bg-paper border-none focus:ring-2 transition-all ${errors.name ? "ring-2 ring-brand-red" : "focus:ring-brand-red"}`}
                placeholder="Your name"
              />
              {errors.name && <p className="text-brand-red text-[10px] font-bold mt-1.5 uppercase tracking-widest">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full px-5 py-3.5 rounded-xl bg-paper border-none focus:ring-2 transition-all ${errors.phone ? "ring-2 ring-brand-red" : "focus:ring-brand-red"}`}
                placeholder="(717) 000-0000"
              />
              {errors.phone && <p className="text-brand-red text-[10px] font-bold mt-1.5 uppercase tracking-widest">{errors.phone}</p>}
            </div>
          </div>
          <div className="mb-5">
            <label className="block text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-5 py-3.5 rounded-xl bg-paper border-none focus:ring-2 transition-all ${errors.email ? "ring-2 ring-brand-red" : "focus:ring-brand-red"}`}
              placeholder="your@email.com"
            />
            {errors.email && <p className="text-brand-red text-[10px] font-bold mt-1.5 uppercase tracking-widest">{errors.email}</p>}
          </div>
          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">How Can We Help?</label>
            <textarea
              rows={4}
              name="message"
              value={formData.message}
              onChange={handleChange}
              className={`w-full px-5 py-3.5 rounded-xl bg-paper border-none focus:ring-2 transition-all ${errors.message ? "ring-2 ring-brand-red" : "focus:ring-brand-red"}`}
              placeholder="Tell us about your HVAC needs..."
            />
            {errors.message && <p className="text-brand-red text-[10px] font-bold mt-1.5 uppercase tracking-widest">{errors.message}</p>}
          </div>
          <Button variant="primary" className="w-full py-5 text-base" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : isSuccess ? "Message Sent!" : "Send Message"}
          </Button>
        </form>
      </div>
    </section>
  );
};
