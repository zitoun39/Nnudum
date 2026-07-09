'use client';

/**
 * Auth Register — Client Redirect (§6 spec)
 *
 * البوابة لا تنفّذ منطق المصادقة. تُحيل فقط إلى Core Accounts
 * مع تمرير نية المستخدم عبر معامل return_to (§7).
 */

import { useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';

const CORE_ACCOUNTS_URL = process.env.NEXT_PUBLIC_CORE_ACCOUNTS_URL ?? 'https://accounts.nudum.com';

export default function RegisterPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const locale = params.locale as string;
  const returnTo = searchParams.get('return_to') ?? '';

  useEffect(() => {
    const url = new URL(`${CORE_ACCOUNTS_URL}/register`);
    if (returnTo) url.searchParams.set('return_to', returnTo);
    url.searchParams.set('locale', locale);
    window.location.replace(url.toString());
  }, [locale, returnTo]);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '20px',
        background: 'var(--bg-deep)',
      }}
    >
      <div
        style={{
          width: '48px',
          height: '48px',
          border: '3px solid var(--panel-border)',
          borderTop: '3px solid var(--gold)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono, monospace', fontSize: '0.85rem' }}>
        جارٍ التحويل إلى صفحة التسجيل...
      </p>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
        لم يتم التحويل تلقائيًا؟{' '}
        <a
          href={`${CORE_ACCOUNTS_URL}/register?return_to=${returnTo}&locale=${locale}`}
          style={{ color: 'var(--gold)' }}
        >
          انقر هنا
        </a>
      </p>
    </div>
  );
}
