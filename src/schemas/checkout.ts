import { z } from "zod";

export const checkoutSchema = z.object({
  name: z.string().trim().min(1, "Enter your name"),
  email: z.email("Enter a valid email address"),
  address: z.string().trim().min(1, "Enter your address"),
  postcode: z
    .string()
    .trim()
    .regex(/^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i, "Enter a valid UK postcode"),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;
