import React, { useState } from 'react';

export interface ReviewDraft {
  rating: number;
  comment: string;
  submitted: boolean;
}

export const ReviewsFeature: React.FC = () => {
  const [review, setReview] = useState<ReviewDraft>({
    rating: 5,
    comment: 'Excelente explicación de Bounded Contexts.',
    submitted: false,
  });

  return (
    <section className="space-y-6">
      <header className="space-y-1">
        <span className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
          Reputación Académica
        </span>
        <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] leading-[1.2] text-[#0B1220]">
          Reseñas y Calificación
        </h2>
        <p className="font-sans text-[16px] leading-[1.5] text-[#0B1220]/75">
          Una única reseña de 1 a 5 estrellas habilitada únicamente cuando la reserva está COMPLETED (RN-21).
        </p>
      </header>

      <div className="rounded-2xl border border-[#0B1220]/10 bg-[#FFFFFF] p-6 space-y-4">
        <div className="flex items-center gap-3">
          <span className="font-sans text-sm font-medium text-[#0B1220]">Calificación (1-5):</span>
          <select
            value={review.rating}
            disabled={review.submitted}
            onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}
            className="rounded-xl border border-[#0B1220]/20 bg-[#E6F4F8]/40 px-3 py-1.5 text-sm font-medium text-[#0B1220]"
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <option key={star} value={star}>
                {star} ★
              </option>
            ))}
          </select>
        </div>
        <textarea
          rows={3}
          disabled={review.submitted}
          value={review.comment}
          onChange={(e) => setReview({ ...review, comment: e.target.value })}
          className="w-full rounded-xl border border-[#0B1220]/20 bg-[#E6F4F8]/40 p-3.5 text-sm text-[#0B1220] focus:border-[#6366F1] focus:outline-none"
        />
        <button
          type="button"
          disabled={review.submitted}
          onClick={() => setReview({ ...review, submitted: true })}
          className="rounded-xl bg-[#6366F1] px-5 py-2.5 text-sm font-bold text-[#FFFFFF] transition hover:bg-[#6366F1]/90 disabled:opacity-50"
        >
          {review.submitted ? 'Reseña registrada' : 'Publicar reseña'}
        </button>
      </div>
    </section>
  );
};
