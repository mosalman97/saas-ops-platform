import { z } from 'zod';

export const OrgPlan = z.enum(['free', 'pro', 'enterprise']);

export const OrganizationSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2).max(80),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers and dashes'),
  plan: OrgPlan,
  createdAt: z.coerce.date(),
});

export const CreateOrganizationSchema = OrganizationSchema.omit({
  id: true,
  createdAt: true,
  plan: true,
});

export type Organization = z.infer<typeof OrganizationSchema>;
export type CreateOrganization = z.infer<typeof CreateOrganizationSchema>;
