import { motion } from "motion/react";
import { StarRating } from "../components/StarRating";
import { REVIEWS } from "../data/reviews";

export const Reviews = () => (
  <section id="reviews" className="py-16 md:py-28 bg-white">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
        <p className="text-brand-red font-bold uppercase tracking-widest text-xs mb-3">
          Customer Reviews
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight mb-4">
          What Our Customers Say
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {REVIEWS.map((review, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-brand-blue-light to-white p-6 md:p-8 rounded-2xl border border-brand-blue/10"
          >
            <StarRating count={review.rating} />
            <p className="mt-4 mb-6 text-ink/70 leading-relaxed italic">
              "{review.text}"
            </p>
            <div>
              <p className="font-bold">{review.name}</p>
              <p className="text-sm text-ink/40">{review.location}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
