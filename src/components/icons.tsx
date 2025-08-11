import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7.5 2a2.5 2.5 0 0 0-2.5 2.5V7" />
      <path d="M2 7.5A2.5 2.5 0 0 0 4.5 10H6" />
      <path d="M10 4.5A2.5 2.5 0 0 0 7.5 2" />
      <path d="M16.5 2a2.5 2.5 0 0 1 2.5 2.5V7" />
      <path d="M22 7.5a2.5 2.5 0 0 1-2.5 2.5H18" />
      <path d="M14 4.5A2.5 2.5 0 0 1 16.5 2" />
      <path d="M7.5 22a2.5 2.5 0 0 1-2.5-2.5V17" />
      <path d="M2 16.5a2.5 2.5 0 0 1 2.5-2.5H6" />
      <path d="M10 19.5A2.5 2.5 0 0 1 7.5 22" />
      <path d="M16.5 22a2.5 2.5 0 0 0 2.5-2.5V17" />
      <path d="M22 16.5a2.5 2.5 0 0 0-2.5-2.5H18" />
      <path d="M14 19.5a2.5 2.5 0 0 0 2.5 2.5" />
      <path d="M10 10h4" />
      <path d="M12 10v4" />
    </svg>
  );
}
