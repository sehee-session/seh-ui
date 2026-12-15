const offset = 4;
const viewportPadding = 8;

export const place = (trigger: HTMLElement, popup: HTMLElement) => {
  const anchor = trigger.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const scrollTop = popup.scrollTop;

  Object.assign(popup.style, {
    top: '0px',
    left: '0px',
    minWidth: `${anchor.width}px`,
    maxWidth: `${viewportWidth - viewportPadding * 2}px`,
    maxHeight: 'none',
  });

  const height = popup.offsetHeight;
  const width = popup.offsetWidth;
  const below = viewportHeight - anchor.bottom - offset - viewportPadding;
  const above = anchor.top - offset - viewportPadding;
  const flipped = height > below && above > below;
  const available = Math.max(flipped ? above : below, 0);
  const top = flipped
    ? anchor.top - offset - Math.min(height, available)
    : anchor.bottom + offset;
  const left = Math.max(
    Math.min(anchor.left, viewportWidth - width - viewportPadding),
    viewportPadding,
  );

  Object.assign(popup.style, {
    top: `${top}px`,
    left: `${left}px`,
    maxHeight: `${available}px`,
  });
  popup.scrollTop = scrollTop;
};
