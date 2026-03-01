import { z } from "zod";

export const EventSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(1, "Title is required").max(80),
  description: z.string().trim().max(500).default(""),
  date: z.string().min(1, "Date is required"), // ISO string or YYYY-MM-DD
  time: z.string().min(1, "Time is required"), // HH:MM
  location: z.string().trim().max(80).default(""),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
});

export type Event = z.infer<typeof EventSchema>;

export const EventInputSchema = EventSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type EventInput = z.infer<typeof EventInputSchema>;