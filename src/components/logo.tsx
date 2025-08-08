import React from 'react';

export default function Logo(props: React.SVGProps<SVGSVGElement>) {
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
      className="h-6 w-6 text-primary"
      {...props}
    >
      <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v2" />
      <path d="M21 14v2a2 2 0 0 1-1 1.73l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 16v-2" />
      <path d="M7 21v-5.5a2.5 2.5 0 0 1 5 0V21" />
      <path d="M12 21v-5.5" />
      <path d="M12 15.5V13" />
      <path d="M17 15.5V21" />
      <path d="M22 12l-7-4-7 4" />
      <path d="M3 12l7 4 7-4" />
      <path d="M12 12v3.5" />
    </svg>
  );
}
