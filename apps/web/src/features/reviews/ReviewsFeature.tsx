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
      <header>
        <h2 className="text-2xl font-bold text-white">Reseñas y Calificación (reviews)</h2>
        <p className="text-sm text-slate-400">
          Una única reseña de 1 a 5 estrellas habilitada únicamente cuando la reserva está COMPLETED (RN-21).
        </p>
      </header>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-300">Calificación (1-5):</span>
          <select
            value={review.rating}
            disabled={review.submitted}
            onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}
            className="rounded-lg border border-slate-700 bg-[#0B1220] px-3 py-1.5 text-sm text-white"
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
          className="w-full rounded-lg border border-slate-700 bg-[#0B1220] p-3 text-sm text-white"
        />
        <button
          type="button"
          disabled={review.submitted}
          onClick={() => setReview({ ...review, submitted: true })}
          className="rounded-lg bg-[#2DD4BF] px-4 py-2 text-sm font-semibold text-[#0B1220] disabled:opacity-50"
        >
          {review.submitted ? 'Reseña registrada' : 'Publicar reseña'}
        </button>
      </div>
    </section>
  );
};
