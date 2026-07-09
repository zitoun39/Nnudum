# البوابة العامة — nudum.com (Public Gateway)
### وثيقة الرؤية والتصميم والبرمجة — منصة نُظُم (Nudum)

> **الحالة:** مُعتمدة كأساس تصميمي بعد تصحيح مبدأ "العمومية = خاصية Auth لا خاصية استضافة"
> **آخر تحديث:** يتبع مخطط "الرؤية المصححة" المعتمد
> **بيئة التطوير المستهدفة:** Antigravity IDE

---

## 1. الرؤية (Vision)

البوابة العامة هي **واجهة نُظُم الأمامية للعالم الخارجي** — نقطة الالتقاء الأولى لأي زائر، مسوّق، أو عميل محتمل قبل أن يدخل في علاقة تعاقدية مع أي وحدة من وحدات المنصة.

### 1.1 الغرض الوحيد (Single Responsibility)

> **البوابة تُقنع ولا تُخدِم.**

- تُقنع الزائر بقيمة كل وحدة (محطتي، جودتي، أرشيفي، موردي).
- **لا تستضيف** أي بيانات حية تخص أي وحدة (كتالوجات، أسعار ديناميكية، قوائم منتجات، لوحات تحكم).
- كل بيانات حية تخص منتجًا ما تعيش **داخل تطبيق ذلك المنتج نفسه**، حتى لو كانت متاحة للعامة بلا تسجيل دخول.

### 1.2 القاعدة المعمارية الحاكمة

```
العمومية (Public) = خاصية حماية (Auth Policy)
وليست خاصية موقع الاستضافة (Hosting Location)
```

هذا يعني: إذا استضاف تطبيق البوابة العامة بيانات حية تخص منتجًا آخر (كتالوج موردي مثلاً) — فهذا **خرق لاستقلالية ذلك المنتج**، بغض النظر عن كون الصفحة عامة بلا تسجيل دخول.

### 1.3 ما تفعله البوابة (In-Scope)

| # | الوظيفة | مثال |
|---|---------|------|
| 1 | صفحات تعريفية ثابتة/شبه ثابتة لكل وحدة | `/products/mahattati` |
| 2 | تسعير وخطط الاشتراك (نصوص وصفية) | `/pricing` |
| 3 | بطاقات تعريفية (Teasers) تربط لكل منتج | بطاقة "موردي" → `mawaridi.nudum.com` |
| 4 | نقطة الدخول لتسجيل حساب موحّد (SSO) | `/auth/register` (يُوجَّه إلى Core) |
| 5 | محتوى تسويقي: مدونة، دراسات حالة، عن الشركة | `/blog`, `/about` |
| 6 | SEO وسرعة التحميل القصوى (SSR/SSG) | Lighthouse ≥ 95 |
| 7 | تعدد اللغات (Ar/En/Fr) | `/ar`, `/en`, `/fr` |

### 1.4 ما لا تفعله البوابة (Out-of-Scope)

| # | لا تفعله | لماذا | أين يجب أن يكون |
|---|----------|-------|------------------|
| 1 | استضافة كتالوج موردي العام | يخرق استقلالية المنتج | `mawaridi.nudum.com/` |
| 2 | لوحات تحكم أي منتج | ليست مسؤولية البوابة | `{product}.nudum.com/dashboard` |
| 3 | منطق الفوترة/الدفع الفعلي | مسؤولية Core Platform | Core `Billing Service` |
| 4 | حالة تسجيل الدخول للمستخدم | البوابة "بلا حالة" اتجاه الجلسة | Core `Accounts Shell` |
| 5 | أي استعلام قاعدة بيانات لمنتج | لا صلاحية وصول مباشر | يُستهلك عبر `Public API Router` فقط عند الحاجة |

---

## 2. المبادئ المعمارية (Architectural Principles)

1. **الاستقلالية (Product Independence):** كل منتج (محطتي/جودتي/أرشيفي/موردي) تطبيق مستقل بالكامل — كوده، نشره، وقاعدة بياناته منفصلة عن البوابة.
2. **البوابة بلا حالة (Stateless Gateway):** لا تخزّن جلسات مستخدمين، لا تعرف من هو المستخدم — أقصى ما تفعله هو التحويل (Redirect) إلى `accounts.nudum.com` أو `{product}.nudum.com`.
3. **Core Platform كطبقة وحيدة للاعتماد:** أي منتج (بما فيها البوابة) يعتمد على Core فقط، لا على منتج آخر مباشرة.
4. **لا استدعاء مباشر بين منتج ومنتج:** أي تواصل بين الوحدات يمر عبر `Event Bus` أو `Public API Router` في Core.
5. **الفصل بين المحتوى والبنية (Headless-first):** المحتوى التسويقي (نصوص، أسعار وصفية، صور) يُدار عبر CMS خفيف قابل للتحرير من غير مطور.

---

## 3. البنية التقنية (Tech Stack)

### 3.1 القرار التقني

| الطبقة | التقنية | السبب |
|--------|---------|-------|
| الإطار (Framework) | **Next.js 14+ (App Router)** | SSR/SSG هجين، ضروري لـ SEO وسرعة `nudum.com` |
| اللغة | **TypeScript** | أمان الأنواع عبر Monorepo مشترك مع باقي المنتجات |
| التنسيق | **Tailwind CSS** | تناسق التصميم مع باقي وحدات المنصة عبر Design Tokens مشتركة |
| تعدد اللغات | **next-intl** | دعم Ar (RTL) / En / Fr (LTR) بمسارات `[locale]` |
| المحتوى | **Headless CMS** (Strapi أو Sanity) | فصل تعديل النصوص/الأسعار عن الكود |
| الاستضافة | **Vercel / Cloudflare Pages** | Edge caching، SSR سريع، ملائم لحركة زوار عالية |
| المراقبة | **Sentry + Web Vitals** | مراقبة الأداء و SEO health |

### 3.2 لماذا Next.js تحديدًا لهذا التطبيق دون غيره من الوحدات

- الوحدات الأخرى (محطتي/جودتي/أرشيفي) تطبيقات محمية بالكامل بـ Auth → لا حاجة فيها لـ SEO ثقيل، فقد تُبنى بـ SPA عادي (React + Vite) داخل الـ Shell المحمي.
- البوابة العامة **الوحيدة** التي تحتاج فهرسة محركات بحث وسرعة أول تحميل (First Contentful Paint)، لذا **Next.js إلزامي هنا وليس اختياريًا**.

### 3.3 التوافق مع Antigravity IDE

- بنية Monorepo باستخدام **Turborepo** أو **Nx** تسمح لـ Antigravity بفهرسة العلاقات بين حزمة `apps/gateway` وحزم `packages/design-tokens` و`packages/core-sdk` دون تضارب.
- كل حزمة (package) لها `tsconfig.json` مستقل يرث من `tsconfig.base.json` الجذري — يسهّل التنقل والإكمال التلقائي داخل الـ IDE.
- تجنّب أي إعداد Build مخصص (Custom Webpack Overrides) قدر الإمكان؛ الاعتماد على إعدادات Next.js القياسية يقلل من تعقيد فهم الـ IDE للمشروع.

---

## 4. هيكلة المشروع (Project Structure)

```
nudum-platform/                      # Monorepo الجذري
├── apps/
│   ├── gateway/                     # ← هذا الملف: البوابة العامة (nudum.com)
│   │   ├── app/
│   │   │   ├── [locale]/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx                 # الصفحة الرئيسية
│   │   │   │   ├── products/
│   │   │   │   │   ├── mahattati/page.tsx
│   │   │   │   │   ├── jawdati/page.tsx
│   │   │   │   │   ├── archivi/page.tsx
│   │   │   │   │   └── mawaridi/page.tsx    # Teaser فقط + رابط خارجي
│   │   │   │   ├── pricing/page.tsx
│   │   │   │   ├── about/page.tsx
│   │   │   │   ├── blog/[slug]/page.tsx
│   │   │   │   └── auth/
│   │   │   │       ├── register/page.tsx    # يوجّه إلى Core Accounts
│   │   │   │       └── login/page.tsx
│   │   │   └── api/
│   │   │       └── revalidate/route.ts       # Webhook لتحديث الكاش من CMS
│   │   ├── components/
│   │   │   ├── ProductTeaserCard.tsx
│   │   │   ├── PricingTable.tsx
│   │   │   └── LocaleSwitcher.tsx
│   │   ├── lib/
│   │   │   ├── cms-client.ts
│   │   │   └── core-sdk-client.ts            # استهلاك Public API Router فقط
│   │   ├── messages/                          # next-intl
│   │   │   ├── ar.json
│   │   │   ├── en.json
│   │   │   └── fr.json
│   │   └── next.config.ts
│   ├── mahattati/
│   ├── jawdati/
│   ├── archivi/
│   └── mawaridi/                     # تطبيق مستقل: / عام + /dashboard محمي
├── packages/
│   ├── design-tokens/                 # ألوان/خطوط مشتركة (Cairo/Almarai/IBM Plex Mono)
│   ├── core-sdk/                      # عميل TypeScript لاستدعاء Core APIs
│   └── ui/                            # مكونات UI مشتركة (Buttons, Cards...)
└── services/
    └── core-platform/                 # Auth · Entitlements · Billing · Event Bus · Public API Router
```

---

## 5. نظام التصميم (Design System)

مُستخرج ومُطابق للمخطط المرجعي (HTML الرؤية المصححة) لضمان اتساق هوية المنصة.

### 5.1 الخطوط (Typography)

| الاستخدام | الخط | الوزن |
|-----------|------|-------|
| العناوين الرئيسية (Cairo) | `Cairo` | 700 / 800 / 900 |
| النصوص العامة (Almarai) | `Almarai` | 400 / 700 / 800 |
| الأكواد/التسميات التقنية | `IBM Plex Mono` | 500 |

```css
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@700;800;900&family=Almarai:wght@400;700;800&family=IBM+Plex+Mono:wght@500&display=swap');
```

### 5.2 لوحة الألوان (Design Tokens)

```css
:root {
  /* خلفيات */
  --bg-deep:        #0A1128;
  --bg-panel:       #101A3D;
  --panel-border:   #24305E;
  --core-band:      #16214A;
  --public-band:    #0A2540;

  /* نصوص */
  --text-main:      #EEF1F9;
  --text-muted:     #8C96BE;

  /* لون الهوية والتنبيه */
  --gold:           #E8A33D;
  --gold-glow:      #F7C878;

  /* ألوان الوحدات — هوية بصرية لكل منتج */
  --mahattati:      #2BB6A3;  /* محطتي  — أخضر مائي */
  --jawdati:        #8B7CF6;  /* جودتي  — بنفسجي */
  --archivi:        #F0765C;  /* أرشيفي — برتقالي مرجاني */
  --mawaridi:       #E2B13C;  /* موردي  — ذهبي */

  /* حالات */
  --danger:         #F0524A;
  --ok:             #3FCF8E;
}
```

> **قاعدة تصميمية:** لون كل وحدة (`--mahattati`, `--jawdati`, `--archivi`, `--mawaridi`) هو المُعرِّف البصري الوحيد المسموح استخدامه للإشارة إليها في أي واجهة عبر المنصة — لا يُستبدل أو يُعاد توليده في تطبيقات الوحدات نفسها، بل يُستورد من `packages/design-tokens`.

### 5.3 مبادئ الـ RTL/LTR

- الاتجاه الافتراضي: `dir="rtl"` عند `locale=ar`.
- عند `locale=en|fr`: `dir="ltr"` مع قلب تلقائي لهوامش Flexbox/Grid عبر `logical properties` (`margin-inline-start` بدل `margin-left`).
- الخط العربي (Cairo/Almarai) لا يُستبدل أبدًا بخط لاتيني عند تبديل اللغة إلى En/Fr — يُستخدم خط ثانٍ متوافق (مثل `Inter`) للمحتوى اللاتيني فقط، معرّف في `design-tokens`.

### 5.4 بطاقة التعريف بالمنتج (Product Teaser Card) — المكوّن المحوري

هذا المكوّن هو "الحد الفاصل" الفعلي بين البوابة والمنتج — يعرض فقط: الاسم، وصفًا قصيرًا، ورابطًا خارجيًا. **لا يحتوي أبدًا على بيانات حية (سعر ديناميكي، عدد منتجات، تقييمات).**

```tsx
// components/ProductTeaserCard.tsx
type ProductTeaserCardProps = {
  slug: 'mahattati' | 'jawdati' | 'archivi' | 'mawaridi';
  title: string;
  description: string;
  externalUrl: string; // مثال: https://mawaridi.nudum.com
};

export function ProductTeaserCard({
  slug,
  title,
  description,
  externalUrl,
}: ProductTeaserCardProps) {
  return (
    <a
      href={externalUrl}
      className={`teaser-card teaser-card--${slug}`}
      rel="noopener"
    >
      <h5>{title}</h5>
      <p>{description}</p>
      <span className="teaser-card__cta">
        {externalUrl.replace('https://', '→ ')}
      </span>
    </a>
  );
}
```

```css
.teaser-card {
  display: block;
  background: rgba(10, 17, 40, 0.6);
  border: 1px solid var(--panel-border);
  border-radius: 8px;
  padding: 10px 12px;
  text-align: center;
  transition: transform .15s ease, border-color .15s ease;
}
.teaser-card:hover { transform: translateY(-2px); }
.teaser-card--mahattati:hover { border-color: var(--mahattati); }
.teaser-card--jawdati:hover   { border-color: var(--jawdati); }
.teaser-card--archivi:hover   { border-color: var(--archivi); }
.teaser-card--mawaridi:hover  { border-color: var(--mawaridi); }
```

---

## 6. المسارات والصفحات (Routes & Pages)

| المسار | النوع | المحتوى | مصدر البيانات |
|--------|-------|---------|----------------|
| `/[locale]` | SSG | الصفحة الرئيسية: Hero + 4 بطاقات Teaser | CMS (Static Build) |
| `/[locale]/products/mahattati` | SSG | وصف تفصيلي + تسعير محطتي | CMS |
| `/[locale]/products/jawdati` | SSG | وصف تفصيلي + تسعير جودتي | CMS |
| `/[locale]/products/archivi` | SSG | وصف تفصيلي + تسعير أرشيفي | CMS |
| `/[locale]/products/mawaridi` | SSG | **بطاقة تعريفية فقط + CTA خارجي** — لا كتالوج | CMS |
| `/[locale]/pricing` | SSG | جدول مقارنة خطط الاشتراك عبر كل الوحدات | CMS |
| `/[locale]/about` | SSG | عن نُظُم | CMS |
| `/[locale]/blog/[slug]` | ISR (Incremental Static Regeneration) | مقالات، دراسات حالة | CMS |
| `/[locale]/auth/register` | Client Redirect | توجيه فوري إلى `accounts.nudum.com/register?return_to=...` | Core Accounts |
| `/[locale]/auth/login` | Client Redirect | توجيه فوري إلى `accounts.nudum.com/login` | Core Accounts |
| `/api/revalidate` | API Route | Webhook من CMS لإعادة بناء الصفحات الثابتة عند تعديل المحتوى | — |

### 6.1 لماذا SSG/ISR وليس SSR بالكامل

محتوى البوابة (الوصف، التسعير، المقالات) **شبه ثابت** — يتغيّر بمعدل مرات قليلة في الشهر عبر فريق التسويق/المبيعات، لا في الزمن الحقيقي. لذا:

- **SSG** للصفحات الثابتة تمامًا (المنتجات، من نحن) → أسرع أداء ممكن، بلا أي استعلام عند الطلب.
- **ISR** للمدونة → إعادة بناء تلقائية كل X ثانية أو عبر Webhook فوري من الـ CMS عند النشر.
- **لا حاجة إطلاقًا لاستدعاء `Public API Router`** من صفحات البوابة نفسها، إلا في حالة واحدة استثنائية: عرض "عداد عملاء نشطين" أو إحصائية عامة حية — وحتى هذه تُخزَّن مؤقتًا (Cache) بمدة لا تقل عن 5 دقائق لتفادي الضغط على Core.

---

## 7. مسار التسجيل والتفعيل (Auth & Entitlements Flow)

البوابة **لا تنفّذ** منطق المصادقة أو الفوترة؛ فقط تُحيل المستخدم إلى Core مع الحفاظ على نية المستخدم (أي منتج كان يريد الاشتراك فيه):

```
1. الزائر على nudum.com/ar/products/mahattati
2. ينقر "ابدأ الآن" → 
   Redirect إلى:
   accounts.nudum.com/register?return_to=mahattati&locale=ar
3. Core Accounts ينشئ الحساب (POST /auth/register)
4. Core Billing يعرض خطط محطتي فقط (بناءً على return_to)
5. بعد الدفع الناجح (SATIM/Chargily):
   Entitlements.activate(userId, 'mahattati')
6. Redirect نهائي إلى:
   mahattati.nudum.com/dashboard?token=...
```

> **ملاحظة معمارية:** معامل `return_to` هو الآلية الوحيدة التي تربط البوابة بمنطق التفعيل، وهو مجرد **تمرير نية (Intent Passing)** عبر الـ URL — لا يحمل أي منطق عمل، ولا تحتاج البوابة لمعرفة تفاصيل الخطط أو الأسعار الفعلية.

---

## 8. التكامل مع Core Platform

| الخدمة | تستخدمها البوابة؟ | كيف |
|--------|---------------------|-----|
| **Auth & Identity** | لا تستدعيها مباشرة | فقط Redirect إلى `accounts.nudum.com` |
| **Entitlements** | لا | لا صلاحية للبوابة على حالة اشتراك أي مستخدم |
| **Billing** | لا | التسعير المعروض في البوابة نص تسويقي ثابت من CMS، وليس استعلامًا حيًا لمحرك الفوترة |
| **Event Bus** | اختياري | يمكن الاستماع لحدث `product.launched` لتحديث بطاقة Teaser تلقائيًا (مثلاً عند إطلاق وحدة جديدة) |
| **Public API Router** (جديد) | نعم، بحذر | فقط لعرض إحصائيات عامة مجمّعة (aggregate) مثل "عدد المنشآت المستخدمة" — **Rate-Limited + Cached إلزاميًا** |

### 8.1 عميل الـ SDK المُستخدم (مثال)

```ts
// packages/core-sdk/public-stats.ts
import { CoreSDK } from './client';

export async function getAggregatePublicStats() {
  // تُستدعى فقط أثناء الـ Build (SSG) أو عبر ISR بفاصل 15 دقيقة على الأقل
  return CoreSDK.get('/public/v1/stats/aggregate', {
    cache: 'force-cache',
    next: { revalidate: 900 }, // 15 دقيقة
  });
}
```

> لاحظ: لا يوجد أي استدعاء لهذا الـ SDK داخل مسارات `products/mawaridi` — تلك الصفحة Teaser بحت.

---

## 9. الأداء و SEO

| المقياس | الهدف |
|---------|-------|
| Lighthouse Performance | ≥ 95 |
| Lighthouse SEO | 100 |
| First Contentful Paint | < 1.2s |
| Largest Contentful Paint | < 2.0s |
| Core Web Vitals | جميعها "Good" |

### إجراءات إلزامية

1. **`next/image`** لجميع الصور مع `priority` على صورة Hero فقط.
2. **`generateMetadata`** ديناميكي لكل صفحة منتج (عنوان + وصف + Open Graph مخصص باللغة الحالية).
3. **Sitemap متعدد اللغات** (`/sitemap.xml`) يشمل جميع مسارات `[locale]`.
4. **`hreflang`** لكل نسخة لغوية من كل صفحة.
5. لا JavaScript غير ضروري في المسار الحرج (Critical Path) — أي تفاعل (مثل Pricing Toggle) يُبنى كـ Client Component معزول (`'use client'`) لا يُحمَّل إلا عند الحاجة.

---

## 10. الأمان (Security)

| الجانب | الإجراء |
|--------|---------|
| Headers | `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY` |
| النماذج (Forms) | لا نماذج تسجيل فعلية داخل البوابة — أي نموذج (تواصل معنا، طلب عرض) يُرسل عبر API محمي بـ reCAPTCHA/Turnstile + Rate Limiting |
| CORS | البوابة لا تكشف أي API عام قابل للاستدعاء من نطاقات خارجية باستثناء `revalidate` webhook (محمي بتوقيع سري) |
| الأسرار (Secrets) | مفاتيح CMS/SDK تُحقن عبر Environment Variables فقط، لا تُضمَّن في الـ Bundle الأمامي (`NEXT_PUBLIC_*` محصورة بما هو آمن للعرض العام حصرًا) |

---

## 11. خارطة الطريق (Roadmap)

| المرحلة | النطاق |
|---------|--------|
| **M1 — الأساس** | إعداد Monorepo، `design-tokens`، الصفحة الرئيسية، صفحات المنتجات الأربع (تعريفية) |
| **M2 — التسعير والتسجيل** | صفحة `/pricing`، تكامل Redirect مع Core Accounts |
| **M3 — المحتوى الديناميكي** | ربط CMS، المدونة، Webhook للـ Revalidation |
| **M4 — التحسين** | SEO متقدم، تحليلات (Analytics)، A/B Testing على صفحة Hero |
| **M5 — الإحصائيات العامة** | تفعيل `Public API Router` لعرض مؤشرات مجمّعة حية |

---

## 12. ملخص القاعدة الذهبية

> إذا وجدت نفسك تكتب كودًا داخل `apps/gateway` يستعلم عن **بيانات حية خاصة بمنتج واحد** (سعر فعلي، عنصر كتالوج، حالة اشتراك) — فهذا مؤشر أكيد أنك تخرق حدود هذه البوابة، والحل هو نقل ذلك المنطق إلى تطبيق المنتج نفسه (`apps/mawaridi` مثلاً)، وترك البوابة بمكوّن `ProductTeaserCard` فقط.
