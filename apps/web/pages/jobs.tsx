import React from 'react';
import { Button } from '@medlink/ui';

export default function Jobs() {
  return (
    <main style={{ padding: 32 }}>
      <h1>Jobs / Locum Board</h1>
      <div style={{ marginBottom: 24 }}>
        <label>Specialty</label>
        <input type="text" style={{ marginRight: 8 }} />
        <label>City</label>
        <input type="text" style={{ marginRight: 8 }} />
        <label>Type</label>
        <select style={{ marginRight: 8 }}>
          <option>Full</option>
          <option>Part</option>
          <option>Locum</option>
        </select>
        <label>Experience</label>
        <input type="number" style={{ width: 80 }} />
      </div>
      <div style={{ border: '1px solid #eee', borderRadius: 8, padding: 16, marginBottom: 16 }}>
        <strong>Hospital Name • Hyderabad • Locum (₹/shift)</strong>
        <p>Title: Cardiologist • Requirements: MD, 5+ YOE</p>
        <Button>Apply</Button>
      </div>
    </main>
  );
}
