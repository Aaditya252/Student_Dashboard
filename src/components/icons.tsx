import type { SVGProps } from "react";

export function SmartMessLogo(props: SVGProps<SVGSVGElement>) {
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
      <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
      <path d="M12 2a10 10 0 0 0-7.53 16.58" />
      <path d="M12 2a10 10 0 0 1 7.53 16.58" />
    </svg>
  );
}

export function BreakfastIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M17 8H7a4 4 0 0 0-4 4v2a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-2a4 4 0 0 0-4-4Z" />
      <path d="M6 8V6" />
      <path d="M10 8V6" />
      <path d="M14 8V6" />
    </svg>
  );
}

export function LunchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
        <path d="M3 11v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3" />
        <path d="M21 11a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v0" />
        <path d="m12 9-2 4" />
        <path d="m14 13 2-4" />
        <path d="M6 9h.01" />
        <path d="M18 9h.01" />
    </svg>
  );
}

export function DinnerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 12v4a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4v-4" />
      <path d="M6 12h12" />
      <path d="M6 4h.01" />
      <path d="M10 4h.01" />
      <path d="M14 4h.01" />
      <path d="M18 4h.01" />
    </svg>
  );
}

export const CookingPot = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2 12v4a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4v-4" />
    <path d="M6 12h12" />
    <path d="M6 4h.01" />
    <path d="M10 4h.01" />
    <path d="M14 4h.01" />
    <path d="M18 4h.01" />
  </svg>
);
