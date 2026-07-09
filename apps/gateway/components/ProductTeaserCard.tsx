import Image from 'next/image';

/**
 * ProductTeaserCard — المكوّن المحوري (§5.4)
 *
 * ARCHITECTURE RULE: هذا المكوّن لا يحمل أبدًا بيانات حية (سعر ديناميكي،
 * عدد منتجات، تقييمات). هو فقط: اسم + وصف + رابط خارجي.
 * أي بيانات حية تخص منتجًا تعيش في تطبيق ذلك المنتج نفسه.
 */

type ProductSlug = 'mahattati' | 'jawdati' | 'archivi' | 'mawaridi';

type ProductTeaserCardProps = {
  slug: ProductSlug;
  title: string;
  description: string;
  /** External URL — e.g. https://mahattati.nudum.com */
  externalUrl: string;
  /** Internal detail page for marketing SEO */
  internalHref?: string;
};

export function ProductTeaserCard({
  slug,
  title,
  description,
  externalUrl,
  internalHref,
}: ProductTeaserCardProps) {
  return (
    <a
      href={internalHref ?? externalUrl}
      className={`teaser-card teaser-card--${slug}`}
      rel={internalHref ? undefined : 'noopener noreferrer'}
      target={internalHref ? undefined : '_blank'}
      aria-label={`${title} — ${description}`}
    >
      {/* Product logo */}
      <div style={{ marginBottom: '12px' }}>
        <Image
          src={`/logos/${slug}.png`}
          alt={`${title} logo`}
          width={56}
          height={56}
          className="product-logo"
          style={{ borderRadius: '12px' }}
        />
      </div>

      <h5 style={{ fontFamily: 'Cairo, sans-serif', fontSize: '1.05rem', fontWeight: 700 }}>
        {title}
      </h5>
      <p style={{ fontSize: '0.85rem', lineHeight: 1.7, color: 'var(--text-muted)', marginTop: '6px' }}>
        {description}
      </p>

      <span className="teaser-card__cta" style={{ marginTop: '14px', display: 'block' }}>
        {externalUrl.replace('https://', '→ ')}
      </span>
    </a>
  );
}

export default ProductTeaserCard;
