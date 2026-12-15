const fileText = (
  <>
    <path d="M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
    <path d="M14 3v5h5M9 13h6M9 17h6" />
  </>
);

export const glyphs = {
  close: <path d="M6 6l12 12M18 6L6 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />,
  monitor: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4M8 21h8" />
    </>
  ),
  expand: <path d="M6 9l6 6 6-6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l3 3 5-6" />
    </>
  ),
  error: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5M12 16h.01" />
    </>
  ),
  warning: (
    <>
      <path d="M10.3 4.5L2.7 17.5a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 4.5a2 2 0 0 0-3.4 0z" />
      <path d="M12 9.5v4M12 17h.01" />
    </>
  ),
  prev: <path d="M20 12H4M9 7l-5 5 5 5" />,
  next: <path d="M4 12h16M15 7l5 5-5 5" />,
  up: <path d="M12 20V4M7 9l5-5 5 5" />,
  down: <path d="M12 4v16M7 15l5 5 5-5" />,
  sort: <path d="M8 4v16M4 16l4 4 4-4M16 20V4M12 8l4-4 4 4" />,
  save: (
    <path d="M5 4h11l4 4v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 4v5h7V4M8 20v-6h8v6" />
  ),
  write: <path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1zM14 20h6" />,
  edit: (
    <path d="M11 21H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h8l5 5v2M14 3v5h5M13 21l.5-2.5 5-5a1.4 1.4 0 0 1 2 2l-5 5L13 21z" />
  ),
  delete: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />,
  preview: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M21 15l-5-5L6 20" />
    </>
  ),
  copy: (
    <>
      <path d="M9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3" />
      <rect x="9" y="3" width="6" height="4" rx="1" />
    </>
  ),
  copySuccess: (
    <>
      <path d="M9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3" />
      <rect x="9" y="3" width="6" height="4" rx="1" />
      <path d="M9 14l2 2 4-4" />
    </>
  ),
  bold: <path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z" />,
  italic: <path d="M19 4h-9M14 20H5M15 4L9 20" />,
  lineThrough: (
    <path d="M5 12h14M16 6.5C15 5.2 13.6 4.5 12 4.5c-2.4 0-4 1.3-4 3.2 0 1.2.6 2 1.8 2.6M14.5 13.7c1 .6 1.5 1.4 1.5 2.5 0 2-1.6 3.3-4 3.3-1.8 0-3.3-.7-4.2-2" />
  ),
  code: <path d="M16 7l5 5-5 5M8 7l-5 5 5 5" />,
  link: (
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  ),
  ul: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  ol: (
    <path d="M10 6h10M10 12h10M10 18h10M4 4h1v4M4 8h2M4 10.5h2L4 13.5h2M4 16h2v4H4M4 18h2" />
  ),
  table: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M3 15h18M12 4v16" />
    </>
  ),
  settings: (
    <>
      <path d="M10 3h4l.5 2.5 1.8 1 2.4-.9 2 3.5-1.9 1.7v2.4l1.9 1.7-2 3.5-2.4-.9-1.8 1L14 21h-4l-.5-2.5-1.8-1-2.4.9-2-3.5 1.9-1.7v-2.4L3.3 9.1l2-3.5 2.4.9 1.8-1z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  signOut: (
    <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M16 8l4 4-4 4M20 12H10" />
  ),
  withdrawal: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21a7 7 0 0 1 14 0M17 8l5 5M22 8l-5 5" />
    </>
  ),
  latest: (
    <>
      <path d="M5 11a8 8 0 0 1 8 8M5 5a14 14 0 0 1 14 14" />
      <circle cx="6" cy="18" r="1" />
    </>
  ),
  series: <path d="M4 4v16M9 4v16M14 5l5 15" />,
  story: fileText,
  empty: fileText,
};
