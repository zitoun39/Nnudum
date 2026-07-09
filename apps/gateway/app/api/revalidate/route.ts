import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

/**
 * CMS Revalidation Webhook (§6 spec)
 *
 * يستقبل طلبات من الـ CMS عند تحديث المحتوى
 * ويُعيد بناء الصفحات الثابتة المتأثرة.
 *
 * Security: محمي بتوقيع سري في الـ header.
 */

const REVALIDATE_TOKEN = process.env.CMS_REVALIDATE_TOKEN;

export async function POST(request: NextRequest) {
  // Verify secret token — لا تكشف أي API بلا توقيع (§10)
  const token = request.headers.get('x-revalidate-token');

  if (!REVALIDATE_TOKEN || token !== REVALIDATE_TOKEN) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json() as {
      type?: string;
      slug?: string;
      locale?: string;
    };

    const { type, slug, locale } = body;

    // Revalidate specific paths based on content type
    if (type === 'product' && slug) {
      for (const loc of ['ar', 'en', 'fr']) {
        revalidatePath(`/${loc}/products/${slug}`);
      }
    } else if (type === 'blog' && slug) {
      for (const loc of ['ar', 'en', 'fr']) {
        revalidatePath(`/${loc}/blog/${slug}`);
      }
    } else if (type === 'pricing') {
      for (const loc of ['ar', 'en', 'fr']) {
        revalidatePath(`/${loc}/pricing`);
      }
    } else if (type === 'homepage') {
      for (const loc of ['ar', 'en', 'fr']) {
        revalidatePath(`/${loc}`);
      }
    } else {
      // Revalidate everything
      revalidatePath('/', 'layout');
    }

    return NextResponse.json({
      revalidated: true,
      type,
      slug,
      locale,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('[revalidate] Error:', error);
    return NextResponse.json(
      { error: 'Failed to revalidate' },
      { status: 500 }
    );
  }
}

// Health check
export async function GET() {
  return NextResponse.json({ status: 'ok', endpoint: 'revalidate' });
}
