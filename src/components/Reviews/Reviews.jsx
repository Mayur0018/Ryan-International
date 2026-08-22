import React, { useState } from 'react';
import { Quote, Send, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import Container from '../Container/Container';

const starterReviews = [
  {
    id: 'demo-jay-khodiyar',
    name: 'JAY KHODIYAAR',
    companyOrRole: 'Valued Buyer & Client',
    review: 'RYAN INTERNATIONAL has consistently delivered high-quality cutter products that meet our expectations. Their cutters offer excellent precision, reliable performance, and long-lasting durability. We are also impressed by their prompt support and professional approach. It has been a pleasure working with RYAN INTERNATIONAL, and we highly recommend their products and services.',
    rating: 5,
    status: 'approved',
  },
  {
    id: 'demo-rinox-tools',
    name: 'Rinox Tools',
    companyOrRole: 'Valued Buyer & Client',
    review: 'We are very satisfied with the quality, performance, and durability of the cutter products supplied by RYAN INTERNATIONAL. Their service and delivery have also been excellent.',
    rating: 5,
    status: 'approved',
  },
  {
    id: 'demo-jay-khodiyar-sales-service',
    name: 'Jay Khodiyaar Sales and Service',
    companyOrRole: 'Valued Buyer & Client',
    review: 'RYAN INTERNATIONAL provides high-quality, durable cutters with excellent performance and professional service. We highly recommend them.',
    rating: 5,
    status: 'approved',
  },
  {
    id: 'demo-oasis-concrete-solutions',
    name: 'Oasis Concrete Solutions',
    companyOrRole: 'Valued Buyer & Client',
    review: 'RYAN INTERNATIONAL cutters are durable, reliable, and deliver excellent performance. We are very satisfied with both the products and their service.',
    rating: 4,
    status: 'approved',
  },
];

const storageKey = 'customer_reviews';

const normalizeReview = (review, index) => {
  if (!review || typeof review !== 'object') return null;

  const name = typeof review.name === 'string' ? review.name.trim() : '';
  const companyOrRole = typeof review.companyOrRole === 'string'
    ? review.companyOrRole.trim()
    : typeof review.role === 'string'
      ? review.role.trim()
      : '';
  const reviewText = typeof review.review === 'string'
    ? review.review.trim()
    : typeof review.text === 'string'
      ? review.text.trim()
      : '';
  const rating = Number(review.rating);
  const status = review.status === 'approved' ? 'approved' : 'pending';

  if (!name || !companyOrRole || !reviewText || !Number.isFinite(rating)) return null;

  return {
    id: review.id || `review-${index}`,
    name,
    companyOrRole,
    review: reviewText,
    rating: Math.min(5, Math.max(1, Math.round(rating))),
    status,
  };
};

const getStoredReviews = () => {
  try {
    const storedReviews = window.localStorage.getItem(storageKey);

    if (!storedReviews) {
      window.localStorage.setItem(storageKey, JSON.stringify(starterReviews));
      return starterReviews;
    }

    const parsedReviews = JSON.parse(storedReviews);
    if (!Array.isArray(parsedReviews) || parsedReviews.length === 0) {
      window.localStorage.setItem(storageKey, JSON.stringify(starterReviews));
      return starterReviews;
    }

    const validReviews = parsedReviews.map(normalizeReview).filter(Boolean);
    if (validReviews.length > 0) {
      window.localStorage.setItem(storageKey, JSON.stringify(validReviews));
      return validReviews;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(starterReviews));
    return starterReviews;
  } catch {
    return starterReviews;
  }
};

const Reviews = () => {
  const [reviews, setReviews] = useState(getStoredReviews);
  const [form, setForm] = useState({ name: '', companyOrRole: '', review: '', rating: 5 });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newReview = {
      id: `review-${Date.now()}`,
      name: form.name.trim(),
      companyOrRole: form.companyOrRole.trim(),
      review: form.review.trim(),
      rating: Number(form.rating),
      status: 'pending',
    };
    const updatedReviews = [newReview, ...reviews];

    setReviews(updatedReviews);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(updatedReviews));
    } catch {
      // Keep the review visible for this session when storage is unavailable.
    }
    setForm({ name: '', companyOrRole: '', review: '', rating: 5 });
  };

  return (
    <section id="reviews" className="bg-[#F8FAFC] py-14 sm:py-20 md:py-24">
      <Container>
        <div className="mb-10 text-center sm:mb-14">
          <div className="mb-4 flex items-center justify-center gap-4">
            <div className="h-px w-10 bg-[#F97316]" />
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#F97316]">Customer Reviews</span>
            <div className="h-px w-10 bg-[#F97316]" />
          </div>
          <h2 className="text-[28px] font-bold leading-tight text-[#0F172A] sm:text-[36px]">Trusted by professionals</h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] leading-[1.7] text-[#64748B]">
            See what customers say about Ryan International tools and service.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr] lg:items-start">
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.map((review, index) => (
              <motion.article
                key={`${review.name}-${index}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="flex min-w-0 flex-col rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.05)]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <Star key={starIndex} size={15} fill={starIndex < review.rating ? '#F59E0B' : 'none'} className={starIndex < review.rating ? 'text-[#F59E0B]' : 'text-[#CBD5E1]'} />
                    ))}
                  </div>
                  <Quote size={20} className="text-[#1E5C96]/30" />
                </div>
                <p className="flex-1 text-[13px] leading-[1.75] text-[#475569]">{review.review}</p>
                <div className="mt-5 border-t border-[#EEF2F6] pt-4">
                  <p className="text-[14px] font-bold text-[#0F172A]">{review.name}</p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">{review.companyOrRole}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="rounded-xl border border-[#DCE3EA] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.05)] sm:p-6">
            <h3 className="text-[20px] font-bold text-[#0F172A]">Share your experience</h3>
            <p className="mt-1 text-[13px] text-[#64748B]">Your feedback helps other professionals choose with confidence.</p>
            <div className="mt-5 flex flex-col gap-3">
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" className="h-11 w-full rounded-lg border border-[#DCE3EA] bg-[#F8FAFC] px-3 text-[13px] text-[#0F172A] outline-none focus:border-[#1E5C96]" />
              <input name="companyOrRole" value={form.companyOrRole} onChange={handleChange} required placeholder="Company or role" className="h-11 w-full rounded-lg border border-[#DCE3EA] bg-[#F8FAFC] px-3 text-[13px] text-[#0F172A] outline-none focus:border-[#1E5C96]" />
              <textarea name="review" value={form.review} onChange={handleChange} required rows={3} placeholder="Tell us about your experience" className="w-full resize-none rounded-lg border border-[#DCE3EA] bg-[#F8FAFC] px-3 py-3 text-[13px] text-[#0F172A] outline-none focus:border-[#1E5C96]" />
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#64748B]">Your rating</span>
                <div className="flex gap-1" role="radiogroup" aria-label="Your rating">
                  {Array.from({ length: 5 }, (_, index) => {
                    const value = index + 1;
                    return (
                      <button key={value} type="button" onClick={() => setForm({ ...form, rating: value })} aria-label={`${value} star${value > 1 ? 's' : ''}`} aria-pressed={form.rating === value} className="rounded p-0.5 transition-transform hover:scale-110">
                        <Star size={19} fill={value <= form.rating ? '#F59E0B' : 'none'} className={value <= form.rating ? 'text-[#F59E0B]' : 'text-[#CBD5E1]'} />
                      </button>
                    );
                  })}
                </div>
              </div>
              <button type="submit" className="mt-1 flex h-11 items-center justify-center gap-2 rounded-lg bg-[#04203B] text-[12px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#1E5C96]">
                <Send size={15} className="text-[#38BDF8]" /> Submit Review
              </button>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
};

export default Reviews;
