
import React from 'react';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function Feed() {
  const { data } = useSWR('http://localhost:4000/posts', fetcher);
  return (
    <main style={{padding: 24}}>
      <h2>Feed</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  )
}
