const base = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const IconPlus = () => (<svg {...base}><path d="M12 5v14M5 12h14" /></svg>)
export const IconClose = () => (<svg {...base}><path d="M6 6l12 12M18 6L6 18" /></svg>)
export const IconExternal = () => (<svg {...base}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>)
export const IconMail = () => (<svg {...base}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>)
export const IconPhone = () => (<svg {...base}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>)
export const IconLinkedin = () => (<svg {...base}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" /></svg>)
export const IconSun = () => (<svg {...base}><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" /></svg>)
export const IconMoon = () => (<svg {...base}><path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z" /></svg>)

// Petite rosette de léopard (séparateur du bandeau défilant)
export const Rosette = () => (
  <svg className="rosette" width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M4 6.5A7 5 -20 0 1 10 2.2" />
      <path d="M13.5 2.6A7 5 -20 0 1 18 7" />
      <path d="M18.4 10.2A7 5 -20 0 1 12.5 13.8" />
      <path d="M8.6 13.6A7 5 -20 0 1 4 10.6" />
    </g>
    <ellipse cx="11" cy="8" rx="2" ry="1.5" fill="currentColor" opacity=".6" />
  </svg>
)
