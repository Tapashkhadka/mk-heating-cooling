import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "./Button";

export const BookingForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "Heating",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(formData.phone)) {
      newErrors.phone = "Invalid phone format";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/xnqkvnzp", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          serviceType: formData.serviceType,
          message: formData.message,
          _subject: `New Booking Request: ${formData.serviceType}`,
        }),
      });
      if (!response.ok) throw new Error("Submission failed");
      setIsSuccess(true);
      onSuccess();
    } catch {
      setErrors({ name: "Something went wrong. Please call us directly." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="py-10 text-center">
        <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center text-brand-blue mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-display font-bold mb-2">
          Request Received!
        </h3>
        <p className="text-ink/60">
          We'll contact you shortly to confirm your appointment.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            className={`w-full px-4 py-3 rounded-xl bg-paper border-none focus:ring-2 transition-all ${
              errors.name ? "ring-2 ring-brand-red" : "focus:ring-brand-red"
            }`}
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1.5">
            Phone
          </label>
          <input
            type="tel"
            className={`w-full px-4 py-3 rounded-xl bg-paper border-none focus:ring-2 transition-all ${
              errors.phone ? "ring-2 ring-brand-red" : "focus:ring-brand-red"
            }`}
            placeholder="(717) 000-0000"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1.5">
          Email
        </label>
        <input
          type="email"
          className={`w-full px-4 py-3 rounded-xl bg-paper border-none focus:ring-2 transition-all ${
            errors.email ? "ring-2 ring-brand-red" : "focus:ring-brand-red"
          }`}
          placeholder="your@email.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </div>
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1.5">
          Service Needed
        </label>
        <select
          className="w-full px-4 py-3 rounded-xl bg-paper border-none focus:ring-2 focus:ring-brand-red transition-all appearance-none"
          value={formData.serviceType}
          onChange={(e) =>
            setFormData({ ...formData, serviceType: e.target.value })
          }
        >
          <option>Heating</option>
          <option>Cooling / AC</option>
          <option>Ductless Mini-Split</option>
          <option>Geothermal</option>
          <option>Water Heater</option>
          <option>Maintenance</option>
          <option>Emergency Repair</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1.5">
          Details (Optional)
        </label>
        <textarea
          rows={3}
          className="w-full px-4 py-3 rounded-xl bg-paper border-none focus:ring-2 focus:ring-brand-red transition-all"
          placeholder="Describe your issue or what you need..."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        className="w-full py-4"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Request Free Estimate"}
      </Button>
    </form>
  );
};
