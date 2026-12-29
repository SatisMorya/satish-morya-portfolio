// The S shares its top stroke with the M. Paths keep the lettering independent of web fonts.
export default function Monogram() {
  return (
    <svg
      className="monogram"
      viewBox="0 0 95 48"
      width="86"
      height="44"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="sm-ink" x1="0" y1="0.25" x2="1" y2="0.75">
          <stop stopColor="var(--sm-start)" />
          <stop offset=".52" stopColor="var(--sm-mid)" />
          <stop offset="1" stopColor="var(--sm-end)" />
        </linearGradient>
      </defs>
      <g transform="translate(9 6) skewX(-11)" fill="url(#sm-ink)">
        <path d="M12 0H45L55 15 65 0H74V36H65V15L55 29 45 15V36H36V8H12C8 8 8 14 12 14H22C37 14 37 36 22 36H0L4 28H22C26 28 26 22 22 22H12C-3 22-3 0 12 0Z" />
      </g>
      <path
        className="sm-spark"
        d="M86 27C87 33 88 34 94 35C88 36 87 37 86 43C85 37 84 36 78 35C84 34 85 33 86 27Z"
      />
    </svg>
  );
}
