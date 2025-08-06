import { useEffect, useRef, useState } from 'react';

/**
 * Hook pour révéler les éléments au scroll avec IntersectionObserver.
 * @param {Object} options - Options IntersectionObserver (threshold, rootMargin...)
 * @returns {Set<string|number>} visibleItems - Set des ids visibles
 */
export function useScrollReveal(options = { threshold: 0.3, rootMargin: '0px 0px -100px 0px' }) {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.id;
            setVisibleItems(prev => new Set([...prev, isNaN(parseInt(id)) ? id : parseInt(id)]));
          }
        });
      },
      options
    );

    const elements = document.querySelectorAll('[data-scroll-reveal]');
    elements.forEach(el => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [options]);

  return visibleItems;
}
