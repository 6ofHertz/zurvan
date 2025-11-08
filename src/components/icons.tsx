import type { SVGProps } from 'react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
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
    <path d="M12 2a10 10 0 1 0 10 10" />
    <path d="M12 22v-2" />
    <path d="M12 8V2" />
    <path d="m16 4-2 2-2-2" />
    <path d="M20 12h-2" />
    <path d="M6 12H2" />
    <path d="m18 16-2-2-2 2" />
  </svg>
);
