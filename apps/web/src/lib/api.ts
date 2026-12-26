import { z } from 'zod';

export async function apiFetch<T extends z.ZodType>(
  url: string,
  schema: T,
  init?: RequestInit,
): Promise<z.infer<T>> {
  // 1. Make the request
  const res = await fetch(url, init);

  // 2. Check the server answered OK (status 200–299)
  if (!res.ok) {
    throw new Error(`Request to ${url} failed with status ${res.status}`);
  }

  // 3. Read the JSON
  const json: unknown = await res.json();

  // 4. Check the data with the schema
  const result = schema.safeParse(json);
  if (!result.success) {
    throw new Error(
      `Unexpected data from ${url}:\n` + z.prettifyError(result.error),
    );
  }

  // 5. Return checked, typed data
  return result.data;
}
