// ============================================================
// Scroll reveal – any element with [data-reveal] fades/slides in
// the first time it enters the viewport. A MutationObserver picks
// up elements rendered later (results, modals, route changes).
// Reduced-motion users get the content immediately (see CSS).
// ============================================================

import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.documentElement.classList.add('no-reveal');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-shown', '');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    const scan = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])').forEach((el) => io.observe(el));
    };
    scan(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        // React may reuse an existing node and just add data-reveal to it
        if (m.type === 'attributes') {
          const t = m.target as HTMLElement;
          if (t.hasAttribute('data-reveal') && !t.hasAttribute('data-shown')) io.observe(t);
          continue;
        }
        m.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches('[data-reveal]')) io.observe(n);
            scan(n);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-reveal'] });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
