import { z } from "zod";

export const domainSchema = z.object({
  name: z.string().min(2, "Nome muito curto"),
  slug: z
    .string()
    .min(2, "Slug muito curto")
    .regex(/^[a-z0-9-]+$/, "Slug inválido"),
  description: z.string().optional().nullable(),
});

export const createDomainSchema = domainSchema;

export const updateDomainSchema = domainSchema.extend({
  id: z.string().cuid(),
});

export type DomainInput = z.infer<typeof domainSchema>;
export type UpdateDomainInput = z.infer<typeof updateDomainSchema>;
