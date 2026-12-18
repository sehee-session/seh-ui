import { useEffect, useState } from 'react';

export const pickActiveIndex = (tops: number[], offset: number) => {
  let active = 0;
  tops.forEach((top, index) => {
    if (top <= offset + 1) active = index;
  });
  return active;
};

export const useActiveHeading = (ids: string[], offset: number) => {
  const [activeId, setActiveId] = useState<string | undefined>(ids[0]);
  const key = ids.join('\n');

  useEffect(() => {
    const headings = ids
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null);
    if (headings.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const update = () => {
      const index = pickActiveIndex(
        headings.map((heading) => heading.getBoundingClientRect().top),
        offset,
      );
      setActiveId(headings[index].id);
    };

    let observer: IntersectionObserver;

    const observe = () => {
      observer?.disconnect();
      const bottom = Math.max(window.innerHeight - offset - 1, 0);
      observer = new IntersectionObserver(update, {
        rootMargin: `-${offset}px 0px -${bottom}px 0px`,
      });
      headings.forEach((heading) => observer.observe(heading));
    };

    update();
    observe();
    window.addEventListener('resize', observe);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observe);
    };
  }, [key, offset]);

  return [activeId, setActiveId] as const;
};
