'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import LocaleSwitcher from '@/components/LocaleSwitcher';

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: `/${locale}/products/mahattati`, label: 'محطتي / Mahattati' },
    { href: `/${locale}/products/jawdati`,   label: 'جودتي / Jawdati' },
    { href: `/${locale}/products/archivi`,   label: 'أرشيفي / Archivi' },
    { href: `/${locale}/products/mawaridi`,  label: 'موردي / Mawaridi' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(10, 17, 40, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--panel-border)',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
        {/* Logo */}
        <Link href={`/${locale}`} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Image
            src="/logos/nudum.png"
            alt="نُظُم"
            width={36}
            height={36}
            style={{ borderRadius: '8px' }}
          />
          <span style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-main)' }}>
            نُظُم
          </span>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }} aria-label="Main navigation">
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--text-muted)',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-main)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                {/* Show localized name from nav or use product name */}
                {link.label.split(' / ')[locale === 'ar' ? 0 : 1]}
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <LocaleSwitcher />
            <Link href={`/${locale}/auth/login`} className="btn btn--outline" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              {t('login')}
            </Link>
            <Link href={`/${locale}/auth/register`} className="btn btn--primary" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
              {t('register')}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
