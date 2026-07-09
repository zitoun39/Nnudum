'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { useTransition } from 'react';

const LOCALES = [
  { code: 'ar', label: 'العربية', flag: '🇩🇿' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
];

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchLocale(newLocale: string) {
    // Replace current locale prefix in path
    const segments = pathname.split('/');
    segments[1] = newLocale;
    const newPath = segments.join('/');
    startTransition(() => {
      router.push(newPath);
    });
  }

  return (
    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
      {LOCALES.map(({ code, label, flag }) => (
        <button
          key={code}
          onClick={() => switchLocale(code)}
          disabled={isPending}
          title={label}
          aria-label={`Switch to ${label}`}
          style={{
            padding: '4px 8px',
            borderRadius: '6px',
            border: '1px solid',
            borderColor: locale === code ? 'var(--gold)' : 'transparent',
            background: locale === code ? 'rgba(232,163,61,0.1)' : 'transparent',
            color: locale === code ? 'var(--gold)' : 'var(--text-muted)',
            fontSize: '0.75rem',
            fontFamily: 'IBM Plex Mono, monospace',
            cursor: isPending ? 'wait' : 'pointer',
            transition: 'all 0.15s ease',
          }}
        >
          {flag} {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
