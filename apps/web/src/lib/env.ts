import { z } from 'zod';

// 1. The rules for your settings
const EnvSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  NEXT_PUBLIC_APP_URL: z.url(),
  DATABASE_URL: z.url().optional(),
  OPENAI_API_KEY: z.string().min(1).optional(),
});

// 2. Check the real values against the rules
const result = EnvSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  DATABASE_URL: process.env.DATABASE_URL,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
});

// 3. Stop with a clear message if something is wrong
if (!result.success) {
  console.error(
    '❌ Invalid environment variables:\n' + z.prettifyError(result.error),
  );
  throw new Error('Invalid environment variables. Check apps/web/.env.local');
}

// 4. Export the checked, typed settings
export const env = result.data;
