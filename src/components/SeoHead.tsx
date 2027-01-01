import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';
import { OG_IMAGES, toAbsoluteAssetUrl, type OgImageEntry } from '../config/ogMeta';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  ogImage?: OgImageEntry;
  ogImageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Record<string, unknown>[];
}

export function buildCanonicalUrl(path: string): string {
  const origin = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${origin}${normalizedPath}`;
}

export function buildAbsoluteImageUrl(assetPath?: string): string {
  return toAbsoluteAssetUrl(
    SITE_CONFIG.siteUrl,
    assetPath || OG_IMAGES.logoFallback.assetPath
  );
}

export function buildOrganizationLogoSchema() {
  const logoUrl = buildAbsoluteImageUrl(OG_IMAGES.logoFallback.assetPath);
  return {
    '@type': 'ImageObject',
    url: logoUrl,
    width: OG_IMAGES.logoFallback.width,
    height: OG_IMAGES.logoFallback.height,
  };
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${buildCanonicalUrl('/')}#organization`,
    name: SITE_CONFIG.brandName,
    url: buildCanonicalUrl('/'),
    logo: buildOrganizationLogoSchema(),
    email: SITE_CONFIG.contactEmail,
    sameAs: [SITE_CONFIG.youtubeUrl, SITE_CONFIG.instagramUrl, SITE_CONFIG.facebookUrl],
    description: SITE_CONFIG.mission,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'editorial inquiries',
      email: SITE_CONFIG.contactEmail,
    },
  };
}

function stripNestedContext(schema: Record<string, unknown>): Record<string, unknown> {
  const { '@context': _ctx, ...rest } = schema;
  return rest;
}

export function SeoHead({
  title,
  description,
  path,
  ogType = 'website',
  ogImage,
  ogImageAlt,
  publishedTime,
  modifiedTime,
  noindex = false,
  breadcrumbs,
  schemas = [],
}: SeoHeadProps) {
  useEffect(() => {
    const canonical = buildCanonicalUrl(path);
    const chosenImage = ogImage ?? OG_IMAGES.logoFallback;
    const imageUrl = buildAbsoluteImageUrl(chosenImage.assetPath);
    const imageAlt = ogImageAlt ?? chosenImage.alt;

    document.title = title;

    const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const removeMeta = (selector: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.remove();
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, nofollow, noarchive' : 'index, follow, max-image-preview:large'
    );
    if (noindex) {
      setMeta('meta[name="googlebot"]', 'name', 'googlebot', 'noindex, nofollow, noarchive');
    } else {
      removeMeta('meta[name="googlebot"]');
    }

    // Open Graph
    setMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_CONFIG.brandName);
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_US');
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    setMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', imageUrl);
    setMeta('meta[property="og:image:type"]', 'property', 'og:image:type', chosenImage.type);
    setMeta('meta[property="og:image:width"]', 'property', 'og:image:width', String(chosenImage.width));
    setMeta('meta[property="og:image:height"]', 'property', 'og:image:height', String(chosenImage.height));
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', imageAlt);

    if (ogType === 'article') {
      if (publishedTime) {
        setMeta('meta[property="article:published_time"]', 'property', 'article:published_time', publishedTime);
      }
      if (modifiedTime) {
        setMeta('meta[property="article:modified_time"]', 'property', 'article:modified_time', modifiedTime);
      }
    } else {
      removeMeta('meta[property="article:published_time"]');
      removeMeta('meta[property="article:modified_time"]');
    }

    // Twitter / X Card
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
    setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', imageAlt);
    setMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonical);

    let linkCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonical);

    const graph: Record<string, unknown>[] = schemas.map((s) => stripNestedContext(s));

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: buildCanonicalUrl(crumb.path),
        })),
      });
    }

    const scriptId = 'spiritual-meaning-jsonld';
    const existing = document.getElementById(scriptId);
    if (graph.length > 0) {
      const script = existing ?? document.createElement('script');
      script.id = scriptId;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(
        graph.length === 1
          ? { '@context': 'https://schema.org', ...graph[0] }
          : { '@context': 'https://schema.org', '@graph': graph }
      );
      if (!existing) document.head.appendChild(script);
    } else if (existing) {
      existing.remove();
    }
  }, [
    title,
    description,
    path,
    ogType,
    ogImage,
    ogImageAlt,
    publishedTime,
    modifiedTime,
    noindex,
    breadcrumbs,
    schemas,
  ]);

  return null;
}
