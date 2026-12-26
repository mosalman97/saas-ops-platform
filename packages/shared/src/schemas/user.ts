import { z } from 'zod';

export const UserRole = z.enum(['owner', 'admin', 'member']);

export const UserSchema = z.object({
  id: z.string().uuid(),
  orgId: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(1).max(80),
  role: UserRole,
  createdAt: z.coerce.date(),
});

export const InviteUserSchema = UserSchema.pick({
  email: true,
  role: true,
});

export type User = z.infer<typeof UserSchema>;
export type InviteUser = z.infer<typeof InviteUserSchema>;
