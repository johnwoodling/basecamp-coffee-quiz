"use client";

import { useState } from "react";
import Link from "next/link";

export default function FeedbackPage() {
  const [submitted, setSubmitted] = useState(false);
  const [funRating, setFunRating] = useState<number | null>(null);
  const [accuracyRating, setAccuracyRating] = useState<number | null>(null);
  const [wouldOrder, setWouldOrder] = useState<string | null>(null);
  const [comments, setComments] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const feedback = {
      timestamp: new Date().toISOString(),
      funRating,
      accuracyRating,
      wouldOrder,
      comments: comments.trim() || null,
    };

    // Save to localStorage
    const existing = localStorage.getItem("quizFeedback");
    const feedbackList = existing ? JSON.parse(existing) : [];
    feedbackList.push(feedback);
    localStorage.setItem("quizFeedback", JSON.stringify(feedbackList));

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 font-sans">
        <div className="card-hand-drawn max-w-md w-full p-10 text-center">
          <div className="mb-6 text-5xl">&#9749;</div>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-espresso mb-4">
            Thanks for your feedback!
          </h1>
          <p className="font-sans text-[var(--text-secondary)] mb-8">
            Your input helps us make the quiz even better.
          </p>
          <Link
            href="/"
            className="btn-primary inline-block px-8 py-3 text-base"
          >
            Take the Quiz Again
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 font-sans">
      <div className="card-hand-drawn max-w-md w-full p-8">
        <p className="text-sm font-sans font-medium tracking-widest uppercase text-[var(--text-muted)] mb-2 text-center">
          Basecamp Coffee
        </p>
        <h1 className="font-serif text-2xl md:text-3xl font-bold text-espresso mb-2 text-center">
          Quick Feedback
        </h1>
        <p className="font-sans text-[var(--text-secondary)] text-center mb-8">
          Takes about 30 seconds
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Fun rating */}
          <div>
            <label className="font-sans font-medium text-[var(--text-primary)] block mb-3">
              How fun was the quiz?
            </label>
            <div className="flex gap-2 justify-between">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setFunRating(n)}
                  className={`flex-1 py-3 rounded-xl border-2 font-sans font-medium transition-all ${
                    funRating === n
                      ? "border-[var(--forest-green)] bg-[var(--forest-green)] text-white"
                      : "border-[rgba(139,105,20,0.12)] bg-[var(--warm-white)] text-[var(--text-primary)] hover:border-[var(--forest-green)]"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-xs text-[var(--text-muted)]">Not fun</span>
              <span className="text-xs text-[var(--text-muted)]">Super fun</span>
            </div>
          </div>

          {/* Accuracy rating */}
          <div>
            <label className="font-sans font-medium text-[var(--text-primary)] block mb-3">
              How accurate was your result?
            </label>
            <div className="flex gap-2 justify-between">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setAccuracyRating(n)}
                  className={`flex-1 py-3 rounded-xl border-2 font-sans font-medium transition-all ${
                    accuracyRating === n
                      ? "border-[var(--forest-green)] bg-[var(--forest-green)] text-white"
                      : "border-[rgba(139,105,20,0.12)] bg-[var(--warm-white)] text-[var(--text-primary)] hover:border-[var(--forest-green)]"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-xs text-[var(--text-muted)]">Way off</span>
              <span className="text-xs text-[var(--text-muted)]">Spot on</span>
            </div>
          </div>

          {/* Would order */}
          <div>
            <label className="font-sans font-medium text-[var(--text-primary)] block mb-3">
              Would you order your recommended drink?
            </label>
            <div className="flex gap-3">
              {["Yes", "Maybe", "No"].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setWouldOrder(option)}
                  className={`flex-1 py-3 rounded-xl border-2 font-sans font-medium transition-all ${
                    wouldOrder === option
                      ? "border-[var(--forest-green)] bg-[var(--forest-green)] text-white"
                      : "border-[rgba(139,105,20,0.12)] bg-[var(--warm-white)] text-[var(--text-primary)] hover:border-[var(--forest-green)]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Comments */}
          <div>
            <label className="font-sans font-medium text-[var(--text-primary)] block mb-3">
              Anything else? <span className="text-[var(--text-muted)] font-normal">(optional)</span>
            </label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Tell us what you think..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl border-2 border-[rgba(139,105,20,0.12)] bg-[var(--warm-white)] font-sans text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--forest-green)] transition-colors resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={funRating === null || accuracyRating === null || wouldOrder === null}
            className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Feedback
          </button>
        </form>

        <p className="text-center mt-6">
          <Link
            href="/"
            className="font-sans text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            &larr; Back to Quiz
          </Link>
        </p>
      </div>
    </div>
  );
}
