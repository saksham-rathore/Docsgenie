import { MapPin, Truck } from "lucide-react";
import { useId } from "react";
export function RouteMap() {
  const blocks = useId();
  return (
    <div className="route" aria-hidden="true">
      <svg aria-hidden="true" viewBox="0 0 340 112" preserveAspectRatio="none">
        <defs>
          <pattern
            id={blocks}
            width="68"
            height="46"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-24)"
          >
            <rect width="68" height="46" fill="#e9ebf1" />
            <path d="M0 0H68V46H0ZM26 0V46M26 20H68" fill="none" stroke="#fff" strokeWidth="3" />
          </pattern>
        </defs>
        <rect width="340" height="112" fill={`url(#${blocks})`} />
        <path
          fill="#cde8cf"
          d="m-4 33 49-22 13 29-49 22zM221 69l32-14 23 52-32 14zM298 0h32l-8 28-32-9z"
        />
        <path
          d="M105-10c5 48 67 32 61 69s-60 17-47 68"
          stroke="#b6dafa"
          strokeWidth="19"
          fill="none"
        />
        <path
          d="M0 98 211 4l136 40M96 118l-66-133M218 120 158-13M257 113l37-123M-8 11l123 32"
          stroke="white"
          strokeWidth="6"
          fill="none"
        />
        <path
          d="M60 73 132 41 148 75 215 45 226 69 276 47"
          stroke="#2446d6"
          strokeWidth="4"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <i>
        <Truck size={17} />
      </i>
      <MapPin size={30} fill="#201d2d" color="white" />
    </div>
  );
}
