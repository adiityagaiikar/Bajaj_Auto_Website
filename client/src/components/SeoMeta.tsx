import { useEffect } from 'react';

interface SeoMetaProps {
  title?: string;
  description?: string;
  keywords?: string;
}

const DEFAULT_TITLE = 'Ramani Bajaj - Official Bajaj Auto Dealership | Gondia, Maharashtra';
const DEFAULT_DESC =
  'Official Bajaj Auto Dealership in Gondia, Maharashtra. Buy Bajaj scooters, book test rides, and explore our premium two-wheeler collection.';
const DEFAULT_KEYWORDS =
  'Bajaj, Scooter, Dealership, Gondia, Maharashtra, Chetak, Pulsar, Two-wheeler, Ramani Bajaj';

export default function SeoMeta({
  title,
  description = DEFAULT_DESC,
  keywords = DEFAULT_KEYWORDS,
}: SeoMetaProps) {
  const fullTitle = title ? `${title} | Ramani Bajaj` : DEFAULT_TITLE;

  useEffect(() => {
    document.title = fullTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
    else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = description;
      document.head.appendChild(meta);
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) metaKeywords.setAttribute('content', keywords);
    else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = keywords;
      document.head.appendChild(meta);
    }

    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [fullTitle, description, keywords]);

  return null;
}
