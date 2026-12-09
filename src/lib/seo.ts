import type { Metadata } from 'next';
import { site } from './site';

const ogImage = { url: '/opengraph-image.png', width: 1200, height: 630, alt: site.title };

/**
 * Metadata cho trang con. openGraph/twitter của trang con thay hẳn của layout (không gộp),
 * nên khai báo đủ ở đây để không mất ảnh chia sẻ, site_name, locale...
 * `fullTitle`: tiêu đề giữ nguyên văn, không ghép hậu tố "— PAL Web Agency" của layout.
 */
export function pageMeta({
  title,
  fullTitle,
  description,
  path,
  keywords,
}: {
  title?: string;
  fullTitle?: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const shareTitle = fullTitle ?? `${title} — ${site.name}`;
  return {
    title: fullTitle ? { absolute: fullTitle } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'vi_VN',
      siteName: site.name,
      title: shareTitle,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [ogImage.url] },
  };
}
