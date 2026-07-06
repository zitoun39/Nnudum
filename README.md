# نُظُم — Nudum

منصة سحابية Modular SaaS متعددة اللغات (Ar/En/Fr)، متاحة كـ PWA وتطبيق Android، لإدارة العمليات الإدارية والتقنية في المنشآت الصناعية ومرافق المياه والخدمات.

**قبل أي تعديل أو كتابة كود: اقرأ `AGENTS.md` أولاً.**

## المنتجات

| المنتج | الحالة | الوصف |
|---|---|---|
| Core (Auth/Entitlements/Billing/Marketplace) | 🚧 قيد البناء | راجع `apps/core-api` |
| محطتي (Mahattati) | ⏳ لم يبدأ | العمليات الميدانية والمحطات |
| جودتي (Jawdati) | ⏳ لم يبدأ | الجودة، التدقيق، المخابر |
| أرشيفي (Archivi) | ⏳ لم يبدأ | إدارة الوثائق والأرشفة |
| موردي (Mawaridi) | ⏳ لاحقاً | سوق الموردين (نموذج Freemium) |

## المراجع الأساسية

- [`AGENTS.md`](./AGENTS.md) — القواعد الملزمة لأي عمل على المستودع (اقرأه أولاً)
- [`docs/04-architecture/architecture-principles.md`](./docs/04-architecture/architecture-principles.md) — 24 مبدأ معماري
- `docs/DESIGN_SYSTEM.md` — نظام التصميم (أضِف ملفك هنا)
- [`docs/11-adr/`](./docs/11-adr/) — قرارات معمارية موثّقة

## التشغيل المحلي

```bash
pnpm install
pnpm dev
```
