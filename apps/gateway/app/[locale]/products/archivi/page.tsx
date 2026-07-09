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
    title: `${t('archivi.name')} — نُظُم`,
    description: t('archivi.description'),
  };
}

const FEATURES = [
  { icon: '🔍', title: 'بحث فوري', desc: 'ابحث في آلاف الوثائق بكلمات مفتاحية، تاريخ، أو نوع الملف في أقل من ثانية.' },
  { icon: '📌', title: 'تحكم بالإصدارات', desc: 'تتبع كل تعديل على الوثيقة مع إمكانية الرجوع لأي إصدار سابق.' },
  { icon: '✍️', title: 'تدفق الموافقات', desc: 'مسارات موافقة رقمية متعددة المراحل مع تتبع كامل للتوقيعات.' },
  { icon: '🗂️', title: 'تصنيف ذكي', desc: 'تصنيف تلقائي للوثائق بحسب النوع والمشروع والمحطة والفترة.' },
  { icon: '🔐', title: 'صلاحيات دقيقة', desc: 'تحكم في من يرى أو يعدّل أو يوافق على كل مستند حسب الدور الوظيفي.' },
  { icon: '📤', title: 'تصدير متعدد الصيغ', desc: 'تصدير الوثائق والتقارير بصيغ PDF، Word، وأكثر بضغطة زر.' },
];

export default async function ArchiviPage({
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
            background: 'linear-gradient(180deg, rgba(183,132,15,0.08) 0%, var(--bg-deep) 100%)',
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
                src="/logos/archivi.png"
                alt="أرشيفي"
                width={80}
                height={80}
                priority
                style={{ borderRadius: '20px', boxShadow: '0 0 40px rgba(183,132,15,0.35)' }}
              />
            </div>
            <div className="badge" style={{ marginBottom: '20px', display: 'inline-flex', borderColor: 'rgba(183,132,15,0.4)', background: 'rgba(183,132,15,0.08)', color: 'var(--archivi)' }}>
              أرشيفي — Archivi
            </div>
            <h1 style={{ fontFamily: 'Cairo, sans-serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, maxWidth: '700px', margin: '0 auto 18px' }}>
              {t('archivi.tagline')}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '580px', margin: '0 auto 36px', lineHeight: 1.8 }}>
              {t('archivi.description')}
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href={`https://accounts.nudum.com/register?return_to=archivi&locale=${locale}`}
                className="btn btn--primary"
                style={{ background: 'var(--archivi)', fontSize: '1rem' }}
              >
                ابدأ مع أرشيفي →
              </a>
              <a href="https://archivi.nudum.com" target="_blank" rel="noopener noreferrer" className="btn btn--outline" style={{ fontSize: '1rem' }}>
                → archivi.nudum.com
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
              حوّل أرشيفك الورقي إلى ذاكرة رقمية
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>استيراد الوثائق الحالية بسهولة. ابدأ مجاناً.</p>
            <a
              href={`https://accounts.nudum.com/register?return_to=archivi&locale=${locale}`}
              className="btn btn--primary"
              style={{ background: 'var(--archivi)', fontSize: '1rem', padding: '14px 36px' }}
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
