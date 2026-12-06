// The little calico cat on the ID card, drawn as an SVG.
export default function Cat() {
  return (
    <svg aria-hidden="true" width="64" height="56" viewBox="0 0 64 56">
      <defs>
        <clipPath id="catHead">
          <ellipse cx="32" cy="32" rx="25" ry="20" />
        </clipPath>
      </defs>
      <path d="M12 20 L10 4 L25 13 Z" fill="#F2A65A" stroke="#2F4A38" strokeWidth="2" strokeLinejoin="round" />
      <path d="M52 20 L54 4 L39 13 Z" fill="#3B2A26" stroke="#2F4A38" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="32" cy="32" rx="26" ry="21" fill="#FFFFFF" />
      <g clipPath="url(#catHead)">
        <path d="M0 10 H30 Q28 24 18 30 Q10 34 0 34 Z" fill="#F2A65A" />
        <path d="M38 10 H64 V36 Q52 30 46 24 Q40 18 38 10 Z" fill="#3B2A26" />
      </g>
      <ellipse cx="32" cy="32" rx="26" ry="21" fill="none" stroke="#2F4A38" strokeWidth="2" />
      <circle cx="23" cy="33" r="2.6" fill="#2F4A38" />
      <circle cx="41" cy="33" r="2.6" fill="#FFFFFF" stroke="#2F4A38" strokeWidth="2" />
      <path d="M30 39 L34 39 L32 41.5 Z" fill="#E591A6" />
      <path d="M32 42 Q29 45 26 43 M32 42 Q35 45 38 43" fill="none" stroke="#2F4A38" strokeWidth="1.5" />
    </svg>
  );
}
