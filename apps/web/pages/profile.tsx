import React from 'react';
import { Button } from '@medlink/ui';

export default function Profile() {
  return (
    <main style={{ padding: 32 }}>
      <h1>Dr. Name ✓ Verified</h1>
      <p>Specialty: Cardiology</p>
      <p>Location: Hyderabad | YOE: 7 | Hospital: Apollo</p>
      <Button>Connect</Button>
      <Button>Message</Button>
      <Button>Refer</Button>
      <div style={{ marginTop: 24 }}>
        <h3>Skills/Procedures</h3>
        <ul>
          <li>Echo (5 endorsements)</li>
          <li>Angioplasty (3 endorsements)</li>
        </ul>
      </div>
    </main>
  );
}
