'use client';

/**
 * Auth Login — Client Redirect (§6 spec)
 * البوابة لا تنفّذ منطق المصادقة — تُحيل فقط إلى Core Accounts.
 */

import { useEffect } from 'react';
import { useParams } from 'next/navigation';

const CORE_ACCOUNTS_URL = process.env.NEXT_PUBLIC_CORE_ACCOUNTS_URL ?? 'https://accounts.nudum.com';

export default function LoginPage() {
  const params = useParams();
  const locale = params.locale as string;

  useEffect(() => {
    const url = new URL(`${CORE_ACCOUNTS_URL}/login`);
    url.searchParams.set('locale', locale);
    window.location.replace(url.toString());
  }, [locale]);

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
        جارٍ التحويل إلى صفحة تسجيل الدخول...
      </p>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
        لم يتم التحويل تلقائيًا؟{' '}
        <a
          href={`${CORE_ACCOUNTS_URL}/login?locale=${locale}`}
          style={{ color: 'var(--gold)' }}
        >
          انقر هنا
        </a>
      </p>
    </div>
  );
}
