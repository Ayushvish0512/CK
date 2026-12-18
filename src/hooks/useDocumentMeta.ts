import { useEffect } from 'react';

export type DocumentMeta = {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  canonical?: string;
};

export function useDocumentMeta(meta: DocumentMeta) {
  useEffect(() => {
    const previousTitle = document.title;
    if (meta.title) {
      document.title = meta.title;
    }

    const setMeta = (name: string, value: string, attr = 'name') => {
      let el = document.head.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    if (meta.description) {
      setMeta('description', meta.description);
    }
    if (meta.keywords) {
      setMeta('keywords', meta.keywords);
    }
    if (meta.ogTitle) {
      setMeta('og:title', meta.ogTitle, 'property');
    }
    if (meta.ogDescription) {
      setMeta('og:description', meta.ogDescription, 'property');
    }
    if (meta.ogImage) {
      setMeta('og:image', meta.ogImage, 'property');
    }
    if (meta.twitterTitle) {
      setMeta('twitter:title', meta.twitterTitle, 'property');
    }
    if (meta.twitterDescription) {
      setMeta('twitter:description', meta.twitterDescription, 'property');
    }

    if (meta.canonical) {
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', meta.canonical);
    }

    return () => {
      document.title = previousTitle;
    };
  }, [meta.title, meta.description, meta.keywords, meta.ogTitle, meta.ogDescription, meta.ogImage, meta.twitterTitle, meta.twitterDescription, meta.canonical]);
}
