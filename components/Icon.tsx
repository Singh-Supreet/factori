import type { ReactNode } from "react";

export type IconName =
  | "search" | "chevron-down" | "chevron-left" | "chevron-right" | "arrow-right" | "download"
  | "reset" | "list" | "grid" | "eye" | "plus" | "check" | "receipt" | "truck" | "badge"
  | "user" | "chat" | "menu" | "close";

const s = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const t = { ...s, strokeWidth: 1.75 } as const;

const paths: Record<IconName, ReactNode> = {
  search: (<><circle cx="11" cy="11" r="7" {...s} /><path d="m20 20-4-4" {...s} /></>),
  "chevron-down": <path d="m6 9 6 6 6-6" {...s} />,
  "chevron-left": <path d="m15 18-6-6 6-6" {...s} />,
  "chevron-right": <path d="m9 18 6-6-6-6" {...s} />,
  "arrow-right": <path d="M5 12h14m-6-6 6 6-6 6" {...s} />,
  download: <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" {...s} />,
  reset: <path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5" {...s} />,
  list: <path d="M4 6h16M4 12h16M4 18h16" {...s} />,
  grid: (<>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1" {...s} /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1" {...s} />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" {...s} /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" {...s} />
  </>),
  eye: (<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" {...s} /><circle cx="12" cy="12" r="3" {...s} /></>),
  plus: <path d="M12 5v14M5 12h14" {...s} />,
  check: <path d="m5 12 5 5 9-10" {...s} />,
  receipt: (<><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" {...t} /><path d="M9 8h6M9 12h6" {...t} /></>),
  truck: (<>
    <path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" {...t} />
    <circle cx="6" cy="18" r="2" {...t} fill="#fff" /><circle cx="17" cy="18" r="2" {...t} fill="#fff" />
  </>),
  badge: (<><circle cx="12" cy="12" r="9" {...t} /><path d="m8.5 12 2.5 2.5 4.5-5" {...t} /></>),
  user: (<><circle cx="12" cy="8" r="4" {...t} /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" {...t} /></>),
  chat: <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12Z" {...t} />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" {...s} />,
  close: <path d="M6 6l12 12M18 6 6 18" {...s} />,
};

interface IconProps {
  name: IconName;
  size?: 14 | 16 | 20;
  className?: string;
}

export function Icon({ name, size = 16, className = "" }: IconProps) {
  return (
    <svg className={`ic ic--${size} ${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}
