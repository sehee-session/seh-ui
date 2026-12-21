import { type RefObject, useEffect, useState } from 'react';

export const pickActiveIndex = (tops: number[], offset: number) => {
  let active = 0;
  tops.forEach((top, index) => {
    if (top <= offset + 1) active = index;
  });
  return active;
};

export const useActiveHeading = (
  ids: string[],
  offset: number,
  scrollRef?: RefObject<HTMLElement | null>,
) => {
  const [activeId, setActiveId] = useState<string | undefined>(ids[0]);
  const key = ids.join('\n');

  useEffect(() => {
    const headings = ids
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null);
    if (headings.length === 0) return;

    const update = () => {
      const rootTop = scrollRef?.current?.getBoundingClientRect().top ?? 0;
      const index = pickActiveIndex(
        headings.map(
          (heading) => heading.getBoundingClientRect().top - rootTop,
        ),
        offset,
      );
      setActiveId(headings[index].id);
    };

    update();
    document.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);

    return () => {
      document.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [key, offset, scrollRef]);

  return [activeId, setActiveId] as const;
};
