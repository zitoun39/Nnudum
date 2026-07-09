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
    title: `${t('jawdati.name')} — نُظُم`,
    description: t('jawdati.description'),
  };
}

const FEATURES = [
  { icon: '🧪', title: 'إدارة العينات', desc: 'تتبع دورة حياة العينات المختبرية من الأخذ حتى تقرير النتيجة.' },
  { icon: '✅', title: 'ضبط الجودة', desc: 'سجلات جودة شاملة تلبي متطلبات ISO 9001 والمعايير الصناعية.' },
  { icon: '📋', title: 'شهادات الجودة', desc: 'إصدار شهادات الجودة رقميًا وإدارة دورة اعتمادها.' },
  { icon: '🔍', title: 'تحليل الانحرافات', desc: 'رصد الانحرافات عن المواصفات وإطلاق إجراءات تصحيحية تلقائية.' },
  { icon: '📊', title: 'إحصاءات المختبر', desc: 'لوحة بيانات تعرض مؤشرات أداء المختبر في الزمن الحقيقي.' },
  { icon: '🔗', title: 'تكامل مع الأجهزة', desc: 'ربط مباشر مع أجهزة المختبر عبر بروتوكولات معيارية.' },
];

export default async function JawdatiPage({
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
        <section
          style={{
            background: 'linear-gradient(180deg, rgba(47,135,85,0.08) 0%, var(--bg-deep) 100%)',
            borderBottom: '1px solid var(--panel-border)',
            paddingBlock: '72px',
            textAlign: 'center',
          }}
        >
          <div className="container">
            <Link href={`/${locale}`} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'inline-block', marginBottom: '32px' }}>
              ← العودة للرئيسية
            </Link>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
              <Image
                src="/logos/jawdati.png"
                alt="جودتي"
                width={80}
                height={80}
                priority
                style={{ borderRadius: '20px', boxShadow: '0 0 40px rgba(47,135,85,0.35)' }}
              />
            </div>
            <div className="badge" style={{ marginBottom: '20px', display: 'inline-flex', borderColor: 'rgba(47,135,85,0.4)', background: 'rgba(47,135,85,0.08)', color: 'var(--jawdati)' }}>
              جودتي — Jawdati
            </div>
            <h1 style={{ fontFamily: 'Cairo, sans-serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, maxWidth: '700px', margin: '0 auto 18px' }}>
              {t('jawdati.tagline')}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '580px', margin: '0 auto 36px', lineHeight: 1.8 }}>
              {t('jawdati.description')}
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href={`https://accounts.nudum.com/register?return_to=jawdati&locale=${locale}`}
                className="btn btn--primary"
                style={{ background: 'var(--jawdati)', fontSize: '1rem' }}
              >
                ابدأ مع جودتي →
              </a>
              <a href="https://jawdati.nudum.com" target="_blank" rel="noopener noreferrer" className="btn btn--outline" style={{ fontSize: '1rem' }}>
                → jawdati.nudum.com
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 style={{ fontFamily: 'Cairo, sans-serif', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, textAlign: 'center', marginBottom: '48px' }}>
              المميزات الرئيسية
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
              {FEATURES.map(feat => (
                <div key={feat.title} className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ fontSize: '2rem' }}>{feat.icon}</div>
                  <h3 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: '1rem' }}>{feat.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ background: 'var(--core-band)', borderTop: '1px solid var(--panel-border)', paddingBlock: '60px', textAlign: 'center' }}>
          <div className="container">
            <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 900, fontSize: '1.8rem', marginBottom: '14px' }}>
              ارفع مستوى جودتك الصناعية اليوم
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>جودتي يتكامل مع أنظمتك الحالية بلا احتكاك.</p>
            <a
              href={`https://accounts.nudum.com/register?return_to=jawdati&locale=${locale}`}
              className="btn btn--primary"
              style={{ background: 'var(--jawdati)', fontSize: '1rem', padding: '14px 36px' }}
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
