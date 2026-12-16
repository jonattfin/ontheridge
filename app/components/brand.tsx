type BrandProps = {
  className?: string;
};

export function BrandMark() {
  return (
    <span className="brand-mark">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path className="brand-ridge" d="M3 23c3-2 5-5 7-8 2-3 4-2 6 1 2-4 4-7 6-10 2 5 4 10 7 17" />
        <path d="M10 15c2 1 4 2 6 1 2 1 4 3 6 1" />
        <circle className="brand-summit-green" cx="10" cy="15" r="1.4" />
        <circle className="brand-summit-orange" cx="22" cy="6" r="1.4" />
      </svg>
    </span>
  );
}

export function Brand({ className = "" }: BrandProps) {
  return (
    <a className={`brand ${className}`} href="#top" aria-label="On the Ridge - home">
      <BrandMark />
      <span>On the <em>Ridge</em></span>
    </a>
  );
}
