'use client';

import { env } from '@/lib/env';

function page() {
  return (
    <div>
      <hr />
      <h1>env test</h1>
      <p>App URL: {env.NEXT_PUBLIC_APP_URL}</p>
      <p>Mode: {env.NODE_ENV}</p>
      <p>Database: {env.DATABASE_URL ? '✅ set' : '⚪ not set yet'}</p>
      <p>AI key: {env.OPENAI_API_KEY ? '✅ set' : '⚪ not set yet'}</p>
    </div>
  );
}

export default page;
