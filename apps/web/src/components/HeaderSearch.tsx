'use client';

import { useState } from 'react';

export function HeaderSearch() {
  const [query, setQuery] = useState('');

  return (
    <input
      type="search"
      placeholder="Search..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      style={{
        width: 300,
        padding: '8px 12px',
        border: '1px solid #ddd',
        borderRadius: 6,
      }}
    />
  );
}
