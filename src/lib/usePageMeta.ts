import { useEffect } from 'react';

const DEFAULT_TITLE = 'Juba Fashion Hub | Authentic Perfumes & Skincare in Juba, South Sudan';
const DEFAULT_DESCRIPTION =
  'Shop 100% authentic Afnan 9PM, Rasasi Hawas fragrances and CeraVe skincare in Juba, South Sudan. Free express delivery, pay on delivery.';

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

// Keeps the tab title, description and canonical in step with the page the
// visitor is actually reading. Crawlers that do not run JavaScript get the
// same tags from the pre-rendered HTML written at build time.
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', `https://jubafashionhub.link${path}`);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', `https://jubafashionhub.link${path}`);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);

    return () => {
      document.title = DEFAULT_TITLE;
      setMeta('meta[name="description"]', 'content', DEFAULT_DESCRIPTION);
      setMeta('link[rel="canonical"]', 'href', 'https://jubafashionhub.link/');
    };
  }, [title, description, path]);
}
