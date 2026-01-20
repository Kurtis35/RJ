import { z } from "zod";
import { contactFormSchema } from "./schema";

export const api = {
  contact: {
    submit: {
      method: "POST",
      path: "/api/contact",
      input: contactFormSchema,
      responses: {
        200: z.object({ success: z.boolean() }),
        400: z.object({ error: z.string() }),
      },
    },
  },
} as const;

// Helper to build URLs (required by frontend generator)
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
