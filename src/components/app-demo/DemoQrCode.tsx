/**
 * Crisp visual QR-style graphic used on simulated ZAPP digital passes & tickets.
 */
export function DemoQrCode({ size = 84 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Visual demo QR ticket graphic"
      className="rounded-lg bg-white p-1.5"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" fill="#070815" />
      <rect x="8" y="8" width="8" height="8" rx="1" fill="#ffffff" />
      <rect x="10" y="10" width="4" height="4" fill="#8e20ca" />

      <rect x="44" y="4" width="16" height="16" rx="2" fill="#070815" />
      <rect x="48" y="8" width="8" height="8" rx="1" fill="#ffffff" />
      <rect x="50" y="10" width="4" height="4" fill="#ff6b1a" />

      <rect x="4" y="44" width="16" height="16" rx="2" fill="#070815" />
      <rect x="8" y="48" width="8" height="8" rx="1" fill="#ffffff" />
      <rect x="10" y="50" width="4" height="4" fill="#2088c8" />

      <rect x="26" y="6" width="4" height="4" fill="#070815" />
      <rect x="34" y="6" width="4" height="4" fill="#070815" />
      <rect x="26" y="14" width="8" height="4" fill="#070815" />
      <rect x="6" y="26" width="4" height="4" fill="#070815" />
      <rect x="14" y="26" width="8" height="4" fill="#070815" />
      <rect x="26" y="26" width="12" height="12" rx="2" fill="#4c1873" />
      <rect x="30" y="30" width="4" height="4" fill="#ffb800" />
      <rect x="44" y="26" width="6" height="4" fill="#070815" />
      <rect x="54" y="26" width="6" height="4" fill="#070815" />
      <rect x="44" y="34" width="4" height="6" fill="#070815" />
      <rect x="52" y="34" width="8" height="4" fill="#070815" />
      <rect x="26" y="44" width="6" height="6" fill="#070815" />
      <rect x="36" y="44" width="4" height="10" fill="#070815" />
      <rect x="44" y="46" width="8" height="4" fill="#070815" />
      <rect x="56" y="46" width="4" height="14" fill="#070815" />
      <rect x="26" y="54" width="8" height="6" fill="#070815" />
      <rect x="44" y="54" width="8" height="6" fill="#070815" />
    </svg>
  );
}
