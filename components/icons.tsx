import type { SVGProps } from "react";

export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M37.8 11.8C31 3.2 14.1 5.4 8.5 17.1C2.2 30.3 11.6 43.5 24.7 42C36.7 40.8 44.5 29.1 39.4 18.1"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M34.5 8.1C22.7 1 6.3 12.5 7.7 26.6C8.9 38.2 23.8 44.5 33.8 34.8C40.8 28 38.6 18 34 14"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M23.5 14V33M17 19.5H31M20 25.5L15.5 31M27 24L32 30M17.5 17L20 14M28.5 17L30 14"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

type IconName =
  | "arrow"
  | "diagonal"
  | "down"
  | "back"
  | "search"
  | "menu"
  | "more"
  | "send"
  | "clip"
  | "smile"
  | "close"
  | "check"
  | "file"
  | "trash"
  | "info"
  | "pin";
const paths: Record<IconName, React.ReactNode> = {
  pin: (
    <>
      <path d="M8 3h8l-1 7 4 4H5l4-4-1-7ZM12 14v7" />
    </>
  ),
  arrow: (
    <>
      <path d="M4 12h15M14 6l6 6-6 6" />
    </>
  ),
  diagonal: (
    <>
      <path d="M6 18 18 6M6 6h12v12" />
    </>
  ),
  down: (
    <>
      <path d="M12 4v16M6 14l6 6 6-6" />
    </>
  ),
  back: (
    <>
      <path d="M20 12H4m6-6-6 6 6 6" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 5 5" />
    </>
  ),
  menu: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </>
  ),
  more: (
    <>
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="19" r="1" />
    </>
  ),
  send: (
    <>
      <path d="m21 3-7 18-4-7-7-4L21 3ZM10 14 21 3" />
    </>
  ),
  clip: (
    <>
      <path
        d="m8 13 7-7a3 3 0 0 1 4 4L9 20a5 5 0 0 1-7-7L13 2a7 7 0 0 1 10 10L12 23"
        transform="translate(2 0) scale(.8)"
      />
    </>
  ),
  smile: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1 3 4 3 4-3 4-3M8 8.5h.01M16 8.5h.01" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12M6 18 18 6" />
    </>
  ),
  check: (
    <>
      <path d="m4 12 4 4 9-9M11 16l9-9" />
    </>
  ),
  file: (
    <>
      <path d="M14 3H5v18h14V8l-5-5ZM14 3v5h5M8 12h8M8 16h6" />
    </>
  ),
  trash: (
    <>
      <path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </>
  ),
};

export function Icon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
