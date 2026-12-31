import { z } from 'zod';

export const IncidentSeverity = z.enum(['low', 'medium', 'high', 'critical']);
export const IncidentStatus = z.enum(['open', 'investigating', 'resolved']);

export const IncidentSchema = z.object({
  id: z.string().uuid(),
  orgId: z.string().uuid(),
  title: z.string().min(3, 'Title must be at least 3 characters long').max(120),
  description: z.string().max(2000).optional(),
  severity: IncidentSeverity,
  status: IncidentStatus,
  assigneeId: z.string().uuid().nullable(),
  createdAt: z.coerce.date(),
});

export const CreateIncidentSchema = IncidentSchema.omit({
  id: true,
  orgId: true,
  createdAt: true,
  status: true,
});

export const UpdateIncidentSchema = CreateIncidentSchema.partial();

export type Incident = z.infer<typeof IncidentSchema>;
export type CreateIncident = z.infer<typeof CreateIncidentSchema>;
export type UpdateIncident = z.infer<typeof UpdateIncidentSchema>;
