import type { LucideIcon } from "lucide-react";
import { useId } from "react";
export function Block({ icon: Icon, tone }: { icon: LucideIcon; tone: "coral" | "blue" | "sun" }) {
  const id = useId();
  return (
    <svg className={`iso-block ${tone}`} viewBox="0 0 160 182" fill="none" aria-hidden="true">
      <defs>
        <pattern id={id} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".78" fill="#171619" />
        </pattern>
      </defs>
      <g strokeLinejoin="round" strokeWidth="1.5" stroke="#151515">
        <path d="M4 46 80 2 156 46 80 90Z" fill="var(--top-face)" />
        <path d="M4 46 80 90 80 178 4 134Z" fill="var(--left-face)" />
        <path d="M80 90 156 46 156 134 80 178Z" fill="var(--right-face)" />
        <path d="M4 46 80 90 80 178 4 134Z" fill={`url(#${id})`} opacity=".65" />
        <path
          d="m95 143 0 14 6-3.5v-14zm11-6.5v14l4-2.3v-14zm10-5.8v14l2-1v-14z"
          stroke="none"
          fill="#151515"
        />
      </g>
      <g transform="matrix(.87 .5 -.87 .5 80 15)" color="#131317">
        <Icon size={60} strokeWidth={2.3} />
      </g>
    </svg>
  );
}
