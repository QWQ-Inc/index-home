type IconProps = { name: string; size?: number };

/** 线性图标（stroke 跟随 currentColor） */
const stroke: Record<string, React.ReactNode> = {
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
};

/** 填充图标 */
const fill: Record<string, React.ReactNode> = {
  x: (
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  ),
  github: (
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.082-.73.082-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.42-1.305.763-1.605-2.665-.303-5.467-1.333-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.296-1.23 3.296-1.23.654 1.653.243 2.873.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.624-5.48 5.92.432.372.816 1.102.816 2.222 0 1.605-.015 2.898-.015 3.293 0 .32.216.695.825.577C20.565 22.296 24 17.797 24 12.5 24 5.87 18.627.5 12 .5Z"
    />
  ),
};

/** 品牌彩色图标（自带配色，不跟随 currentColor） */
const brand: Record<string, React.ReactNode> = {
  stripe: (
    <>
      <rect width="24" height="24" rx="3" fill="#533AFD" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#fff"
        d="M5.625 18.375 18.375 15.671V5.625L5.625 8.361V18.375Z"
      />
    </>
  ),
};

export default function Icon({ name, size = 24 }: IconProps) {
  if (brand[name]) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        {brand[name]}
      </svg>
    );
  }
  if (fill[name]) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {fill[name]}
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {stroke[name] ?? null}
    </svg>
  );
}
