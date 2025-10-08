import type { SVGProps } from "react";

export function ReactIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-11.5 -10.23174 23 20.46348"
    >
      <circle cx="0" cy="0" r="2.05" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

export function MernIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 6V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2" />
      <path d="M4 12v-2h16v2" />
      <path d="M4 18v-2h16v2" />
      <path d="M4 22v-2h16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
      <path d="M6 6.5A2.5 2.5 0 0 1 8.5 4h0A2.5 2.5 0 0 1 11 6.5v0A2.5 2.5 0 0 1 8.5 9h0A2.5 2.5 0 0 1 6 6.5Z" />
      <path d="M13 12.5a2.5 2.5 0 0 1 2.5-2.5h0a2.5 2.5 0 0 1 2.5 2.5v0a2.5 2.5 0 0 1-2.5 2.5h0a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M6 18.5A2.5 2.5 0 0 1 8.5 16h0a2.5 2.5 0 0 1 2.5 2.5v0A2.5 2.5 0 0 1 8.5 21h0A2.5 2.5 0 0 1 6 18.5Z" />
    </svg>
  );
}

export function DataEngIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v18" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 12h18" />
      <path d="m16 21-4-4-4 4" />
      <path d="m8 3 4 4 4-4" />
    </svg>
  );
}
