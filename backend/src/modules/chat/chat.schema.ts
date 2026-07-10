import { z } from "zod";

export const chatSchema = z.object({
  conversationId: z.string(),
  message: z.string().min(1),
});
