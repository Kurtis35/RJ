import { z } from "zod";

// Contact Form Schema - Used for validation on frontend and backend
export const contactFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// Review Schema - Used for localStorage implementation
export const reviewSchema = z.object({
  id: z.string(),
  name: z.string().min(2, "Name is required"),
  rating: z.number().min(1).max(6), // 1-6 stars as requested
  text: z.string().min(5, "Review text is required"),
  date: z.string(),
});

export type Review = z.infer<typeof reviewSchema>;

// SEO Meta Types
export interface SEOMeta {
  title: string;
  description: string;
  canonical?: string;
}
