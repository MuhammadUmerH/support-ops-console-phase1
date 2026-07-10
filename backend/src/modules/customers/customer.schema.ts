import { z } from "zod";

export const createCustomerSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  phone: z.string().optional(),
});
