import { useEffect } from 'react';

const SITE_SUFFIX = 'SKS College of Nursing, Salem';

export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_SUFFIX}` : SITE_SUFFIX;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', document.title);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}

