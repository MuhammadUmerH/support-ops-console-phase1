import { z } from "zod";

export const createOrderSchema = z.object({
  orderNumber: z.string().min(3),
  total: z.number().positive(),
  customerId: z.string(),
});
