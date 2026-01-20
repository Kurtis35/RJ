import { useState, useEffect } from "react";
import { reviewSchema, type Review } from "@shared/schema";
import { z } from "zod";

const STORAGE_KEY = 'rj-plumbing-reviews';

// Helper to seed initial reviews if empty
const seedReviews = (): Review[] => [
  {
    id: "1",
    name: "Sarah Jenkins",
    rating: 6,
    text: "Absolutely fantastic service! The team arrived within an hour for our burst geyser emergency. Professional, clean, and honest pricing.",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
  },
  {
    id: "2",
    name: "Mike Van Der Merwe",
    rating: 6,
    text: "Best renovators in Cape Town. They transformed our bathroom completely. Attention to detail is unmatched.",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
  },
  {
    id: "3",
    name: "Thandiwe Nkosi",
    rating: 5,
    text: "Great work on the leak detection. Found the issue quickly and fixed it without mess.",
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString(),
  }
];

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setReviews(parsed);
      } catch (e) {
        console.error("Failed to parse reviews", e);
        setReviews(seedReviews());
      }
    } else {
      const initial = seedReviews();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      setReviews(initial);
    }
  }, []);

  const addReview = (reviewData: Omit<Review, "id" | "date">) => {
    const newReview: Review = {
      ...reviewData,
      id: Math.random().toString(36).substring(7),
      date: new Date().toISOString(),
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReviews));
    return newReview;
  };

  const getStats = () => {
    if (reviews.length === 0) return { average: 0, total: 0 };
    const total = reviews.length;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return {
      average: (sum / total).toFixed(1),
      total
    };
  };

  return {
    reviews,
    addReview,
    stats: getStats()
  };
}
