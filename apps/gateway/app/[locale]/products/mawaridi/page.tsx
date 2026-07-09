/**
 * صفحة موردي — Teaser ONLY
 *
 * ARCHITECTURE RULE (§1.4 & §12):
 * هذه الصفحة تحتوي على بطاقة تعريفية فقط + رابط خارجي.
 * لا كتالوج، لا قوائم منتجات، لا أسعار ديناميكية.
 * البيانات الحية لموردي تعيش في: https://mawaridi.nudum.com
 */

import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'products' });
  return {
    title: `${t('mawaridi.name')} — نُظُم`,
    description: t('mawaridi.description'),
  };
}

export default async function MawaridiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'products' });

  return (
    <>
      <Navbar />
      <main>
        {/* ─── Teaser Hero — the ONLY content allowed here ── */}
        <section
          style={{
            minHeight: '70vh',
            display: 'flex',
            alignItems: 'center',
            background: 'linear-gradient(180deg, rgba(107,76,154,0.08) 0%, var(--bg-deep) 100%)',
            borderBottom: '1px solid var(--panel-border)',
            paddingBlock: '72px',
            textAlign: 'center',
          }}
        >
          <div className="container">
            <Link href={`/${locale}`} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'inline-block', marginBottom: '32px' }}>
              ← العودة للرئيسية
            </Link>

            {/* No logo PNG for Mawaridi yet — use color block placeholder */}
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '20px',
                background: 'var(--mawaridi)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                margin: '0 auto 24px',
                boxShadow: '0 0 40px rgba(107,76,154,0.4)',
              }}
              role="img"
              aria-label="موردي"
            >
              🛒
            </div>

            <div
              className="badge"
              style={{
                marginBottom: '20px',
                display: 'inline-flex',
                borderColor: 'rgba(107,76,154,0.4)',
                background: 'rgba(107,76,154,0.08)',
                color: 'var(--mawaridi)',
              }}
            >
              موردي — Mawaridi
            </div>

            <h1
              style={{
                fontFamily: 'Cairo, sans-serif',
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                fontWeight: 900,
                maxWidth: '700px',
                margin: '0 auto 18px',
              }}
            >
              {t('mawaridi.tagline')}
            </h1>

            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.1rem',
                maxWidth: '580px',
                margin: '0 auto 36px',
                lineHeight: 1.8,
              }}
            >
              {t('mawaridi.description')}
            </p>

            {/* Architecture note banner */}
            <div
              style={{
                maxWidth: '560px',
                margin: '0 auto 36px',
                padding: '14px 20px',
                border: '1px solid rgba(107,76,154,0.3)',
                borderRadius: '8px',
                background: 'rgba(107,76,154,0.05)',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                fontFamily: 'IBM Plex Mono, monospace',
                lineHeight: 1.7,
                textAlign: locale === 'ar' ? 'right' : 'left',
              }}
            >
              <span style={{ color: 'var(--mawaridi)' }}>// NOTE</span>{' '}
              الكتالوج الكامل لموردي، قوائم الموردين، وأسعار المنتجات تعيش في{' '}
              <a href="https://mawaridi.nudum.com" style={{ color: 'var(--mawaridi)' }}>
                mawaridi.nudum.com
              </a>{' '}
              — هذه الصفحة تعريفية بحت.
            </div>

            {/* Single external CTA — this is a Teaser, redirect only */}
            <a
              href="https://mawaridi.nudum.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              style={{
                background: 'var(--mawaridi)',
                fontSize: '1rem',
                padding: '14px 36px',
              }}
            >
              {t('mawaridi.cta')} →
            </a>
          </div>
        </section>

        {/* ─── What is Mawaridi ──────────────────────── */}
        <section className="section section--sm">
          <div className="container" style={{ maxWidth: '700px', textAlign: 'center' }}>
            <h2
              style={{
                fontFamily: 'Cairo, sans-serif',
                fontSize: '1.6rem',
                fontWeight: 800,
                marginBottom: '20px',
              }}
            >
              ما هو موردي؟
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, fontSize: '1rem' }}>
              موردي هو سوق إلكتروني B2B متخصص يربط موردي المواد الكيميائية لمعالجة المياه، معدات التحلية، 
              ومستلزمات المختبرات الصناعية — بمشتريي المنشآت الصناعية والمائية في منطقة MENA.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, fontSize: '1rem', marginTop: '16px' }}>
              موردي منتج مستقل بالكامل عن باقي منتجات نُظُم — له نطاقه الخاص،
              قاعدة بياناته الخاصة، وفريق تطويره المستقل.
            </p>

            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', marginTop: '40px', flexWrap: 'wrap' }}>
              {[
                { icon: '🏭', label: 'مستلزمات صناعية' },
                { icon: '🧪', label: 'مواد كيميائية' },
                { icon: '💧', label: 'معدات تحلية' },
                { icon: '📦', label: 'مستلزمات مختبر' },
              ].map(cat => (
                <div
                  key={cat.label}
                  style={{
                    background: 'var(--bg-panel)',
                    border: '1px solid var(--panel-border)',
                    borderRadius: '12px',
                    padding: '16px 20px',
                    fontSize: '0.875rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    minWidth: '120px',
                  }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{cat.icon}</span>
                  {cat.label}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '48px' }}>
              <a
                href="https://mawaridi.nudum.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'IBM Plex Mono, monospace',
                  fontSize: '1rem',
                  color: 'var(--mawaridi)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                → زيارة mawaridi.nudum.com
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
