
import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <main style={{padding: 24, fontFamily: 'sans-serif'}}>
      <h1>MedLink</h1>
      <p>Welcome to the doctor professional network.</p>
      <nav style={{display:'flex', gap:16}}>
        <Link href="/feed">Feed</Link>
        <Link href="/jobs">Jobs</Link>
      </nav>
    </main>
  );
}
