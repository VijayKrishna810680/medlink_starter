import React from 'react';
import { Button } from '@medlink/ui';

export default function Onboarding() {
  return (
    <main style={{ padding: 32, maxWidth: 400, margin: 'auto' }}>
      <h1>MedLink Onboarding</h1>
      <form>
        <label>Full Name</label>
        <input type="text" style={{ width: '100%', marginBottom: 12 }} />
        <label>Email or Mobile</label>
        <input type="text" style={{ width: '100%', marginBottom: 12 }} />
        <Button type="button">Send OTP</Button>
        <label>Password</label>
        <input type="password" style={{ width: '100%', marginBottom: 12 }} />
        <Button type="submit">Continue</Button>
      </form>
    </main>
  );
}
