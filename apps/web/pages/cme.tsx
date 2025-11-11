import React from 'react';
import { Button } from '@medlink/ui';

export default function CME() {
  return (
    <main style={{ padding: 32 }}>
      <h1>CME / Events</h1>
      <div style={{ border: '1px solid #eee', borderRadius: 8, padding: 16, marginBottom: 16 }}>
        <strong>Title: Cardiology Update</strong>
        <p>Organizer: MedLink CME</p>
        <p>Date: 2025-12-01 • Credits: 2</p>
        <Button>Register</Button>
        <Button>Save</Button>
      </div>
    </main>
  );
}
