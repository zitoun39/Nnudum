import { useTranslations, useLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ProductTeaserCard } from '@/components/ProductTeaserCard';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });

  return {
    title: 'نُظُم | Nudum Platform',
    description: t('subheadline'),
  };
}

const PRODUCTS = [
  {
    slug: 'mahattati' as const,
    externalUrl: 'https://mahattati.nudum.com',
    internalHref: undefined, // set at runtime with locale
    color: '#216FA0',
  },
  {
    slug: 'jawdati' as const,
    externalUrl: 'https://jawdati.nudum.com',
    color: '#2F8755',
  },
  {
    slug: 'archivi' as const,
    externalUrl: 'https://archivi.nudum.com',
    color: '#B7840F',
  },
  {
    slug: 'mawaridi' as const,
    externalUrl: 'https://mawaridi.nudum.com',
    color: '#6B4C9A',
  },
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });
  const tp = await getTranslations({ locale, namespace: 'products' });

  return (
    <>
      <Navbar />

      <main>
        {/* ─── Hero Section ─────────────────────────────── */}
        <section
          className="hero-band section"
          style={{ textAlign: 'center', paddingBlock: '96px 80px' }}
        >
          <div className="container">
            {/* Badge */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
              <span className="badge fade-in-up">
                <span className="glow-dot" style={{ width: '6px', height: '6px' }} />
                {t('badge')}
              </span>
            </div>

            {/* Logo */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
              <Image
                src="/logos/nudum.png"
                alt="نُظُم"
                width={80}
                height={80}
                priority
                style={{ borderRadius: '20px', boxShadow: '0 0 40px rgba(16,101,138,0.4)' }}
              />
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: 'Cairo, sans-serif',
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                fontWeight: 900,
                lineHeight: 1.2,
                maxWidth: '800px',
                margin: '0 auto 20px',
                color: 'var(--text-main)',
              }}
              className="fade-in-up"
            >
              {t('headline')}
            </h1>

            {/* Sub-headline */}
            <p
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                color: 'var(--text-muted)',
                maxWidth: '560px',
                margin: '0 auto 44px',
                lineHeight: 1.8,
              }}
              className="fade-in-up"
            >
              {t('subheadline')}
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                href={`/${locale}/auth/register`}
                className="btn btn--primary"
                style={{ fontSize: '1rem', padding: '14px 32px' }}
              >
                {t('cta_primary')} →
              </Link>
              <Link
                href={`/${locale}/products/mahattati`}
                className="btn btn--outline"
                style={{ fontSize: '1rem', padding: '14px 32px' }}
              >
                {t('cta_secondary')}
              </Link>
            </div>

            {/* Stats */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '60px',
                marginTop: '72px',
                flexWrap: 'wrap',
              }}
            >
              {[
                { value: '200+', label: t('stats_facilities') },
                { value: '99.9%', label: t('stats_uptime') },
                { value: '3', label: t('stats_countries') },
              ].map(({ value, label }) => (
                <div key={label} className="stat-item">
                  <div className="stat-item__value">{value}</div>
                  <div className="stat-item__label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Products Teaser Grid ─────────────────────── */}
        <section className="section section--sm" style={{ background: 'var(--core-band)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2
                style={{
                  fontFamily: 'Cairo, sans-serif',
                  fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                  fontWeight: 800,
                  marginBottom: '14px',
                }}
              >
                {tp('title')}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
                {tp('subtitle')}
              </p>
            </div>

            <div className="product-grid">
              {PRODUCTS.map(({ slug, externalUrl }) => (
                <ProductTeaserCard
                  key={slug}
                  slug={slug}
                  title={tp(`${slug}.name` as 'mahattati.name')}
                  description={tp(`${slug}.description` as 'mahattati.description')}
                  externalUrl={externalUrl}
                  internalHref={`/${locale}/products/${slug}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ─── Architecture Guarantee Band ─────────────── */}
        <section
          style={{
            background: 'var(--public-band)',
            borderBlock: '1px solid var(--panel-border)',
            paddingBlock: '48px',
          }}
        >
          <div className="container" style={{ textAlign: 'center' }}>
            <p
              style={{
                fontFamily: 'IBM Plex Mono, monospace',
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                maxWidth: '700px',
                margin: '0 auto',
                lineHeight: 1.8,
              }}
            >
              <span style={{ color: 'var(--gold)' }}>// ARCHITECTURE</span>{' '}
              كل منتج مستقل تمامًا — كوده، نشره، وقاعدة بياناته منفصلة.
              البوابة تُقنع ولا تُخدِم.
            </p>
          </div>
        </section>

        {/* ─── Product Logos showcase ───────────────────── */}
        <section className="section section--sm">
          <div className="container">
            <h2
              style={{
                fontFamily: 'Cairo, sans-serif',
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 800,
                textAlign: 'center',
                marginBottom: '48px',
              }}
            >
              منظومة{' '}
              <span style={{ color: 'var(--gold)' }}>نُظُم</span>
              {' '}— أربعة منتجات، نظام واحد
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '24px',
              }}
            >
              {PRODUCTS.map(({ slug, externalUrl, color }) => (
                <div
                  key={slug}
                  className={`panel showcase-card showcase-card--${slug}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '32px 24px',
                  }}
                >
                  <Image
                    src={`/logos/${slug}.png`}
                    alt={tp(`${slug}.name` as 'mahattati.name')}
                    width={64}
                    height={64}
                    style={{ borderRadius: '14px' }}
                  />
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, marginBottom: '4px' }}>
                      {tp(`${slug}.name` as 'mahattati.name')}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {tp(`${slug}.tagline` as 'mahattati.tagline')}
                    </div>
                  </div>
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: 'IBM Plex Mono, monospace',
                      fontSize: '0.75rem',
                      color,
                      textDecoration: 'none',
                    }}
                  >
                    {externalUrl.replace('https://', '→ ')}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Final CTA ────────────────────────────────── */}
        <section
          style={{
            background: 'linear-gradient(135deg, var(--bg-panel) 0%, var(--core-band) 100%)',
            borderTop: '1px solid var(--panel-border)',
            paddingBlock: '80px',
            textAlign: 'center',
          }}
        >
          <div className="container">
            <h2
              style={{
                fontFamily: 'Cairo, sans-serif',
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                fontWeight: 900,
                marginBottom: '16px',
              }}
            >
              جاهز لبدء رحلتك مع{' '}
              <span className="gold-text">نُظُم؟</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '36px', fontSize: '1rem' }}>
              سجّل حسابًا مجانًا وابدأ بالمنتج الذي تحتاجه.
            </p>
            <Link
              href={`/${locale}/auth/register`}
              className="btn btn--primary"
              style={{ fontSize: '1.05rem', padding: '16px 40px' }}
            >
              {t('cta_primary')} →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
