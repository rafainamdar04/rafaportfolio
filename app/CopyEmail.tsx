'use client';

import { useState } from 'react';

// Shows the email as text; clicking copies it to the clipboard.
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older browsers or insecure contexts: fall back to a hidden textarea.
      const t = document.createElement('textarea');
      t.value = email;
      t.style.cssText = 'position:fixed;opacity:0';
      document.body.append(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button type="button" className="copy-email" onClick={copy} title="Copy email">
      {email}
      <span className="copied" aria-live="polite">{copied ? 'copied' : ''}</span>
    </button>
  );
}
