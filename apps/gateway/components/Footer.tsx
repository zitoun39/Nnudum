'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';

const PRODUCTS = [
  { slug: 'mahattati', href: '/products/mahattati' },
  { slug: 'jawdati',   href: '/products/jawdati' },
  { slug: 'archivi',   href: '/products/archivi' },
  { slug: 'mawaridi',  href: '/products/mawaridi' },
];

export default function Footer() {
  const t = useTranslations('footer');
  const tp = useTranslations('products');
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'var(--bg-panel)',
        borderTop: '1px solid var(--panel-border)',
        paddingBlock: '48px 32px',
      }}
    >
      <div className="container">
        {/* Top grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '40px',
            marginBottom: '48px',
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <Image
                src="/logos/nudum.png"
                alt="نُظُم"
                width={36}
                height={36}
                style={{ borderRadius: '8px' }}
              />
              <span
                style={{
                  fontFamily: 'Cairo, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  color: 'var(--text-main)',
                }}
              >
                نُظُم
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '220px' }}>
              {t('tagline')}
            </p>
          </div>

          {/* Products */}
          <div>
            <h6 style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.9rem', marginBottom: '14px', color: 'var(--text-main)' }}>
              {t('products')}
            </h6>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {PRODUCTS.map(({ slug, href }) => (
                <Link
                  key={slug}
                  href={`/${locale}${href}`}
                  style={{ fontSize: '0.85rem', color: 'var(--text-muted)', transition: 'color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-main)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  {tp(`${slug}.name` as `mahattati.name`)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Company */}
          <div>
            <h6 style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.9rem', marginBottom: '14px', color: 'var(--text-main)' }}>
              {t('company')}
            </h6>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { href: `/${locale}/about`, label: t('about') },
                { href: `/${locale}/blog`, label: t('blog') },
                { href: `/${locale}/pricing`, label: 'Pricing' },
              ].map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ fontSize: '0.85rem', color: 'var(--text-muted)', transition: 'color 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-main)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h6 style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.9rem', marginBottom: '14px', color: 'var(--text-main)' }}>
              {t('legal')}
            </h6>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Link
                href={`/${locale}/privacy`}
                style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}
              >
                {t('privacy')}
              </Link>
              <Link
                href={`/${locale}/terms`}
                style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}
              >
                {t('terms')}
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid var(--panel-border)',
            paddingTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono, monospace' }}>
            © {year} نُظُم — Nudum Platform. {t('rights')}.
          </p>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span className="glow-dot" />
            <span style={{ fontSize: '0.75rem', color: 'var(--ok)', fontFamily: 'IBM Plex Mono, monospace' }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
