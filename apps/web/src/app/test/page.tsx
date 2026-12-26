'use client';

import { env } from '@/lib/env';
import { z } from 'zod';
import { apiFetch } from '@/lib/api';

export default async function TestPage() {
  const TodoSchema = z.object({
    id: z.number(),
    title: z.string(),
    completed: z.boolean(),
  });
  const todos = await apiFetch(
    'https://jsonplaceholder.typicode.com/todos?_limit=5',
    z.array(TodoSchema),
  );
  return (
    <div>
      <hr />
      <h1>apiFetch test</h1>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            {t.completed ? '✅' : '⬜'} {t.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
