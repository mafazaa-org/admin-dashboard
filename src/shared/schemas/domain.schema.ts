import { z } from "zod";

export const domainSchema = z.object({
  id: z.string().optional(),
  domain: z
    .string()
    .min(1, "النطاق مطلوب")
    .regex(
      /^([a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/,
      "يرجى إدخال نطاق صحيح (مثال: example.com)"
    ),
  category: z.string().min(1, "الفئة مطلوبة"),
  reason: z.string().optional(),
});

export type DomainFormData = z.infer<typeof domainSchema>;
