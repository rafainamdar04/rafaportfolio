'use client';

import { useState } from 'react';

// A plain mailto link hands off to whatever mail client (or none) the OS has
// configured, which is a dead end on most people's machines. Copying the
// address instead is the one interaction that always works.
export default function CopyEmailLink({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard API can be unavailable (older browsers, insecure context) —
      // fall back to the mailto so the click still does something useful.
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button type="button" className="lnk lnk-btn" onClick={handleClick}>
      {copied ? 'Copied!' : 'Email'}
    </button>
  );
}
