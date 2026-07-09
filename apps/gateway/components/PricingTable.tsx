'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

type PlanTier = 'free' | 'professional' | 'enterprise';

type Plan = {
  tier: PlanTier;
  price: Record<'monthly' | 'annual', string>;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const MAHATTATI_PLANS: Plan[] = [
  {
    tier: 'free',
    price: { monthly: '0', annual: '0' },
    features: ['5 محطات', 'تنبيهات أساسية', 'لوحة تحكم واحدة', 'تقارير شهرية'],
    cta: 'ابدأ مجاناً',
  },
  {
    tier: 'professional',
    price: { monthly: '299', annual: '239' },
    features: ['50 محطة', 'تنبيهات فورية', 'لوحات تحكم غير محدودة', 'تقارير مخصصة', 'دعم أولوية'],
    cta: 'ابدأ الآن',
    highlighted: true,
  },
  {
    tier: 'enterprise',
    price: { monthly: 'اتصل', annual: 'اتصل' },
    features: ['محطات غير محدودة', 'API مخصص', 'SLA مضمون 99.9%', 'مدير حساب مخصص', 'نشر داخلي (On-Premise)'],
    cta: 'تواصل مع المبيعات',
  },
];

export default function PricingTable() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const t = useTranslations('pricing');

  return (
    <div>
      {/* Toggle */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0', marginBottom: '40px' }}>
        <button
          onClick={() => setBilling('monthly')}
          style={{
            padding: '8px 20px',
            borderRadius: '8px 0 0 8px',
            border: '1px solid var(--panel-border)',
            background: billing === 'monthly' ? 'var(--gold)' : 'transparent',
            color: billing === 'monthly' ? '#0A1128' : 'var(--text-muted)',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s',
            fontSize: '0.9rem',
          }}
        >
          {t('monthly')}
        </button>
        <button
          onClick={() => setBilling('annual')}
          style={{
            padding: '8px 20px',
            borderRadius: '0 8px 8px 0',
            border: '1px solid var(--panel-border)',
            borderInlineStart: 'none',
            background: billing === 'annual' ? 'var(--gold)' : 'transparent',
            color: billing === 'annual' ? '#0A1128' : 'var(--text-muted)',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s',
            fontSize: '0.9rem',
          }}
        >
          {t('annual')}
          {' '}
          <span
            style={{
              display: 'inline-block',
              background: billing === 'annual' ? '#0A1128' : 'rgba(232,163,61,0.15)',
              color: billing === 'annual' ? '#E8A33D' : '#E8A33D',
              fontSize: '0.7rem',
              borderRadius: '4px',
              padding: '1px 5px',
              marginInlineStart: '4px',
            }}
          >
            {t('save')}
          </span>
        </button>
      </div>

      {/* Plans grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          maxWidth: '900px',
          margin: '0 auto',
        }}
      >
        {MAHATTATI_PLANS.map(plan => (
          <div
            key={plan.tier}
            style={{
              background: plan.highlighted ? 'rgba(33, 111, 160, 0.08)' : 'var(--bg-panel)',
              border: `1px solid ${plan.highlighted ? 'var(--mahattati)' : 'var(--panel-border)'}`,
              borderRadius: '16px',
              padding: '28px 24px',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {plan.highlighted && (
              <div
                style={{
                  position: 'absolute',
                  top: '-12px',
                  insetInlineStart: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--mahattati)',
                  color: '#fff',
                  fontSize: '0.72rem',
                  padding: '3px 12px',
                  borderRadius: '99px',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  fontFamily: 'Cairo, sans-serif',
                }}
              >
                الأكثر طلبًا
              </div>
            )}

            <div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
                {t(plan.tier as 'free')}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                {plan.price[billing] === 'اتصل' ? (
                  <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: '1.8rem', fontWeight: 900, color: 'var(--text-main)' }}>
                    اتصل
                  </span>
                ) : (
                  <>
                    <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '2.2rem', fontWeight: 700, color: 'var(--gold)' }}>
                      ${plan.price[billing]}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/ {t('month' as 'monthly')}</span>
                  </>
                )}
              </div>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              {plan.features.map(feat => (
                <li key={feat} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <span style={{ color: 'var(--ok)', flexShrink: 0 }}>✓</span>
                  {feat}
                </li>
              ))}
            </ul>

            <a
              href={`https://accounts.nudum.com/register?return_to=mahattati`}
              style={{
                display: 'block',
                textAlign: 'center',
                padding: '10px',
                borderRadius: '8px',
                background: plan.highlighted ? 'var(--mahattati)' : 'transparent',
                border: `1px solid ${plan.highlighted ? 'var(--mahattati)' : 'var(--panel-border)'}`,
                color: plan.highlighted ? '#fff' : 'var(--text-main)',
                fontWeight: 700,
                fontSize: '0.9rem',
                transition: 'all 0.2s',
                fontFamily: 'Cairo, sans-serif',
                textDecoration: 'none',
              }}
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </div>

      <p style={{ textAlign: 'center', marginTop: '28px', fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'IBM Plex Mono, monospace' }}>
        * الأسعار تسويقية استرشادية — التسعير الفعلي يتم عبر صفحة الاشتراك في Core Platform
      </p>
    </div>
  );
}
