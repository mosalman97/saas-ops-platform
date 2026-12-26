import { z } from 'zod';
import {
  CreateIncidentSchema,
  type Incident,
  type ApiResponse,
} from '@ops/shared';

// Fake "database" for now: a list in memory (cleared when the server restarts)
const incidents: Incident[] = [];

// Fake logged-in company for now (real auth comes later in your roadmap)
const CURRENT_ORG_ID = '00000000-0000-4000-8000-000000000001';

// GET /api/incidents → list all incidents
export async function GET() {
  const body: ApiResponse<Incident[]> = { ok: true, data: incidents };
  return Response.json(body);
}

// POST /api/incidents → create a new incident
export async function POST(req: Request) {
  // 1. Read the body safely
  const json: unknown = await req.json().catch(() => null);

  // 2. Check it with the "create" schema
  const parsed = CreateIncidentSchema.safeParse(json);

  // 3. Bad data → 400 with a clear message
  if (!parsed.success) {
    const body: ApiResponse<never> = {
      ok: false,
      error: z.prettifyError(parsed.error),
    };
    return Response.json(body, { status: 400 });
  }

  // 4. Good data → the server adds the fields the user may NOT set
  const incident: Incident = {
    ...parsed.data,
    id: crypto.randomUUID(),
    orgId: CURRENT_ORG_ID,
    status: 'open',
    createdAt: new Date(),
  };

  incidents.push(incident);

  // 5. Return the created incident (201 = "Created")
  const body: ApiResponse<Incident> = { ok: true, data: incident };
  return Response.json(body, { status: 201 });
}
