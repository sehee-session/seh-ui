import { type RefObject, useEffect } from 'react';

const findScroller = (node: HTMLElement) => {
  let parent = node.parentElement;
  while (parent && parent !== document.body) {
    if (/auto|scroll|overlay/.test(getComputedStyle(parent).overflowY)) {
      return parent;
    }
    parent = parent.parentElement;
  }
  return null;
};

const hasKeyboardFocus = (node: HTMLElement) => {
  const active = document.activeElement;
  return (
    active !== null && node.contains(active) && active.matches(':focus-visible')
  );
};

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

export const useHideOnScroll = (
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
) => {
  useEffect(() => {
    const node = ref.current;
    if (!enabled || !node) {
      return;
    }

    const scroller = findScroller(node);
    const target: HTMLElement | Window = scroller ?? window;
    let hidden = 0;
    let stickStart = 0;

    const getPosition = () => {
      const element = scroller ?? document.documentElement;
      const position = scroller ? scroller.scrollTop : window.scrollY;
      const max = element.scrollHeight - element.clientHeight;
      return Math.max(0, max > 0 ? Math.min(position, max) : position);
    };

    const getStickTop = () => parseFloat(getComputedStyle(node).top) || 0;

    const getDistanceToStick = (stickTop: number) => {
      const scrollerTop = scroller
        ? scroller.getBoundingClientRect().top + scroller.clientTop
        : 0;
      return node.getBoundingClientRect().top + hidden - scrollerTop - stickTop;
    };

    const hide = (next: number) => {
      hidden = next;
      node.style.translate = next > 0 ? `0 ${-next}px` : '';
    };

    let last = getPosition();

    const handleScroll = () => {
      const position = getPosition();
      const delta = position - last;
      last = position;

      const stickTop = getStickTop();
      const distance = getDistanceToStick(stickTop);
      if (distance > 0.5) {
        stickStart = position + distance;
        hide(0);
        return;
      }

      if (prefersReducedMotion() || hasKeyboardFocus(node)) {
        hide(0);
        return;
      }

      const limit = Math.min(
        node.offsetHeight + stickTop,
        Math.max(0, position - stickStart),
      );
      hide(Math.min(Math.max(hidden + delta, 0), limit));
    };

    const handleFocus = () => {
      if (hidden === 0 || !hasKeyboardFocus(node)) {
        return;
      }
      hide(0);
      if (getPosition() !== last) {
        target.scrollTo({ top: last, behavior: 'instant' });
      }
    };

    const distance = getDistanceToStick(getStickTop());
    if (distance > 0.5) {
      stickStart = last + distance;
    }

    target.addEventListener('scroll', handleScroll, { passive: true });
    node.addEventListener('focusin', handleFocus);

    return () => {
      target.removeEventListener('scroll', handleScroll);
      node.removeEventListener('focusin', handleFocus);
      hide(0);
    };
  }, [ref, enabled]);
};
