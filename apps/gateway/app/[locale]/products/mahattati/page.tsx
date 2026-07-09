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
    title: `${t('mahattati.name')} — نُظُم`,
    description: t('mahattati.description'),
    openGraph: {
      title: `${t('mahattati.name')} | Nudum`,
      description: t('mahattati.description'),
    },
  };
}

const FEATURES = [
  { icon: '📊', title: 'مراقبة لحظية', desc: 'تتبع مؤشرات أداء المحطة في الزمن الحقيقي عبر لوحة تحكم مرئية.' },
  { icon: '🔧', title: 'جدولة الصيانة', desc: 'برمجة خطط الصيانة الوقائية والتصحيحية وتتبع تنفيذها.' },
  { icon: '🚨', title: 'نظام تنبيهات ذكي', desc: 'تنبيهات فورية عبر SMS والبريد الإلكتروني عند تجاوز الحدود الحرجة.' },
  { icon: '📈', title: 'تحليل الأداء', desc: 'تقارير دورية وتوجهات تساعد في اتخاذ قرارات تشغيلية أفضل.' },
  { icon: '🔒', title: 'إدارة الصلاحيات', desc: 'تحكم دقيق في صلاحيات كل مستخدم حسب دوره ومسؤولياته.' },
  { icon: '🌐', title: 'تعدد اللغات', desc: 'واجهة كاملة بالعربية والإنجليزية والفرنسية.' },
];

export default async function MahattatiPage({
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
        {/* ─── Hero ─────────────────────────────────── */}
        <section
          style={{
            background: 'linear-gradient(180deg, rgba(33,111,160,0.08) 0%, var(--bg-deep) 100%)',
            borderBottom: '1px solid var(--panel-border)',
            paddingBlock: '72px',
            textAlign: 'center',
          }}
        >
          <div className="container">
            <Link
              href={`/${locale}`}
              style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'inline-block', marginBottom: '32px' }}
            >
              ← العودة للرئيسية
            </Link>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
              <Image
                src="/logos/mahattati.png"
                alt="محطتي"
                width={80}
                height={80}
                priority
                style={{ borderRadius: '20px', boxShadow: '0 0 40px rgba(33,111,160,0.35)' }}
              />
            </div>

            <div className="badge" style={{ marginBottom: '20px', display: 'inline-flex' }}>
              محطتي — Mahattati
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
              {t('mahattati.tagline')}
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
              {t('mahattati.description')}
            </p>

            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {/* Intent passing per spec §7: return_to=mahattati */}
              <a
                href={`https://accounts.nudum.com/register?return_to=mahattati&locale=${locale}`}
                className="btn btn--primary"
                style={{ background: 'var(--mahattati)', fontSize: '1rem' }}
              >
                ابدأ مع محطتي →
              </a>
              <a
                href="https://mahattati.nudum.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
                style={{ fontSize: '1rem' }}
              >
                → mahattati.nudum.com
              </a>
            </div>
          </div>
        </section>

        {/* ─── Features ─────────────────────────────── */}
        <section className="section">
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
              المميزات الرئيسية
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '20px',
              }}
            >
              {FEATURES.map(feat => (
                <div key={feat.title} className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ fontSize: '2rem' }}>{feat.icon}</div>
                  <h3 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: '1rem' }}>
                    {feat.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA Band ─────────────────────────────── */}
        <section
          style={{
            background: 'var(--core-band)',
            borderTop: '1px solid var(--panel-border)',
            paddingBlock: '60px',
            textAlign: 'center',
          }}
        >
          <div className="container">
            <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 900, fontSize: '1.8rem', marginBottom: '14px' }}>
              هل أنت مستعد لرقمنة عمليات محطتك؟
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>
              ابدأ بخطة مجانية، لا بطاقة ائتمانية مطلوبة.
            </p>
            <a
              href={`https://accounts.nudum.com/register?return_to=mahattati&locale=${locale}`}
              className="btn btn--primary"
              style={{ background: 'var(--mahattati)', fontSize: '1rem', padding: '14px 36px' }}
            >
              ابدأ الآن مجاناً
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
