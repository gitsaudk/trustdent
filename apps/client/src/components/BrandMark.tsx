export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" fill="currentColor" />
      <path
        d="M16 7.4c-2.1 0-2.9 1.2-4.4 1.2-1.1 0-1.7-.6-2.6-.6-1.5 0-2.6 1.5-2.6 3.7 0 3.1 1.5 5.4 2.6 7.7.7 1.5 1 3.1 1.5 3.9.4.7 1.4.8 1.9.1.7-1 1-2.4 1.4-4 .3-1.2.9-2 2.2-2s1.9.8 2.2 2c.4 1.6.7 3 1.4 4 .5.7 1.5.6 1.9-.1.5-.8.8-2.4 1.5-3.9 1.1-2.3 2.6-4.6 2.6-7.7 0-2.2-1.1-3.7-2.6-3.7-.9 0-1.5.6-2.6.6-1.5 0-2.3-1.2-4.4-1.2Z"
        fill="#ffffff"
      />
    </svg>
  );
}
