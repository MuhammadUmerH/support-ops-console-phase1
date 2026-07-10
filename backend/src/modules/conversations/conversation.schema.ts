import { z } from "zod";

export const createConversationSchema = z.object({
  customerId: z.string(),
  orderId: z.string().optional(),
});
