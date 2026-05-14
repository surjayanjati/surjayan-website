import { randomUUID } from "crypto";
import { env } from "../config/env";
import { getCollection } from "../storage/mongo";

export interface ContactQueryInput {
  name?: string;
  email?: string;
  message?: string;
}

class ContactService {
  async submitQuery(input: ContactQueryInput) {
    const name = input.name?.trim();
    const email = input.email?.trim().toLowerCase();
    const message = input.message?.trim();

    if (!name || name.length < 2) {
      throw new Error("Please enter your name.");
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Please enter a valid email address.");
    }

    if (!message || message.length < 10) {
      throw new Error("Please enter a message with at least 10 characters.");
    }

    const submission = {
      id: randomUUID(),
      recipient: env.contactEmail,
      name,
      email,
      message,
      createdAt: new Date().toISOString()
    };

    const collection = await getCollection<typeof submission>("contact_queries");
    await collection.insertOne(submission);

    return {
      success: true,
      message: "Query submitted successfully."
    };
  }
}

export const contactService = new ContactService();
