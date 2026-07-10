import { z } from "zod";

export const createMessageSchema = z.object({
  conversationId: z.string().min(1),
  sender: z.enum(["CUSTOMER", "AI", "HUMAN"]),
  content: z.string().min(1),
});
