import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '../../i18n/routing';
import '../globals.css';

type Locale = 'ar' | 'en' | 'fr';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<Locale, string> = {
    ar: 'نُظُم — منظومة متكاملة لإدارة المنشآت الصناعية والمائية',
    en: 'Nudum — Integrated Industrial & Water Facility Management',
    fr: 'Nudum — Gestion intégrée des installations industrielles',
  };

  const descriptions: Record<Locale, string> = {
    ar: 'أربعة منتجات مستقلة — محطتي، جودتي، أرشيفي، موردي — لإدارة كاملة ومتكاملة لمنشآتك الصناعية والمائية.',
    en: 'Four independent products — Mahattati, Jawdati, Archivi, Mawaridi — for complete and integrated management of your industrial and water facilities.',
    fr: 'Quatre produits indépendants — Mahattati, Jawdati, Archivi, Mawaridi — pour une gestion complète et intégrée de vos installations.',
  };

  const l = (locale as Locale) in titles ? (locale as Locale) : 'ar';

  return {
    title: {
      default: titles[l],
      template: `%s | نُظُم`,
    },
    description: descriptions[l],
    metadataBase: new URL('https://nudum.com'),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ar: '/ar',
        en: '/en',
        fr: '/fr',
      },
    },
    openGraph: {
      title: titles[l],
      description: descriptions[l],
      type: 'website',
      locale: locale,
      siteName: 'نُظُم | Nudum',
    },
    twitter: {
      card: 'summary_large_image',
      title: titles[l],
      description: descriptions[l],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={dir}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
