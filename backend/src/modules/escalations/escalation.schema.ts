import { z } from "zod";

export const createEscalationSchema = z.object({
  conversationId: z.string(),
  reason: z.string().min(5),
});
