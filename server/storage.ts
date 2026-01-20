import { type ContactFormData } from "@shared/schema";

export interface IStorage {
  submitContact(data: ContactFormData): Promise<void>;
}

export class MemStorage implements IStorage {
  async submitContact(data: ContactFormData): Promise<void> {
    // In a real app, this would send an email or save to DB.
    // For this frontend-only scope, we just log it.
    console.log("New Contact Form Submission:", data);
  }
}

export const storage = new MemStorage();
