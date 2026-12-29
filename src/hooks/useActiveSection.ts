import { useEffect, useState } from 'react';

/** Minimal scroll-spy over known section ids in document order. */
export function useActiveSection(ids: readonly string[], enabled = true): string | null {
  const [active, setActive] = useState<string | null>(null);
  const idsKey = ids.join(',');

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      setActive(null);
      return;
    }

    const list = idsKey.split(',').filter(Boolean);
    let frame = 0;

    const update = () => {
      frame = 0;
      const probeLine = Math.min(window.innerHeight * 0.38, 360);
      let current: string | null = null;

      for (const id of list) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= probeLine) {
          current = id;
        }
      }

      const doc = document.documentElement;
      if (current && window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        for (let index = list.length - 1; index >= 0; index -= 1) {
          const id = list[index];
          if (id && document.getElementById(id)) {
            current = id;
            break;
          }
        }
      }

      setActive((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [enabled, idsKey]);

  return active;
}
