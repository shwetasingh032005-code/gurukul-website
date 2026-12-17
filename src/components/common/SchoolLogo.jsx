import { useId } from "react";

export default function SchoolLogo({ className = "w-12 h-12", variant = "primary" }) {
  const uniqueId = useId().replace(/:/g, "");
  const topArcId = `gcps-top-arc-${uniqueId}`;
  const bottomArcId = `gcps-bottom-arc-${uniqueId}`;

  const isLight = variant === "light";
  const ringBg = isLight ? "#F5F5FA" : "#252B59";
  const ringText = isLight ? "#252B59" : "#F5F5FA";
  const innerBg = isLight ? "#252B59" : "#F5F5FA";
  const shieldFill = isLight ? "#F5F5FA" : "#252B59";
  const letterFill = isLight ? "#252B59" : "#F5F5FA";
  const gold = "#D6AD60";

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Gurukul Children Public School Official Crest Logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <path id={topArcId} d="M 19,60 A 41,41 0 1,1 101,60" />
        <path id={bottomArcId} d="M 103,62 A 43,43 0 1,1 17,62" />
      </defs>

      {/* Outer seal circle */}
      <circle cx="60" cy="60" r="57" fill={ringBg} stroke={gold} strokeWidth="2.5" />
      <circle cx="60" cy="60" r="51.5" fill="none" stroke={gold} strokeWidth="0.9" strokeOpacity="0.65" />

      {/* Inner circle */}
      <circle cx="60" cy="60" r="35" fill={innerBg} stroke={gold} strokeWidth="1.6" />

      {/* Curved School Name */}
      <text
        fill={ringText}
        fontSize="8.8"
        fontWeight="700"
        fontFamily="Poppins, sans-serif"
        letterSpacing="1.1"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          GURUKUL CHILDREN
        </textPath>
      </text>

      <text
        fill={ringText}
        fontSize="8.8"
        fontWeight="700"
        fontFamily="Poppins, sans-serif"
        letterSpacing="1.2"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          PUBLIC SCHOOL
        </textPath>
      </text>

      {/* Side accent dots */}
      <circle cx="15.5" cy="60" r="2" fill={gold} />
      <circle cx="104.5" cy="60" r="2" fill={gold} />

      {/* Left & Right Laurel Leaves */}
      <g fill="none" stroke={gold} strokeWidth="1.5" strokeLinecap="round">
        <path d="M 38 74 C 31 64 31 50 38 40" />
        <path d="M 34 66 L 30 62 M 33 58 L 28.5 54 M 34 50 L 30 46" />
        <path d="M 82 74 C 89 64 89 50 82 40" />
        <path d="M 86 66 L 90 62 M 87 58 L 91.5 54 M 86 50 L 90 46" />
      </g>

      {/* Central Crest Shield */}
      <path
        d="M 43 38 L 77 38 L 77 57 C 77 68 68 75 60 79 C 52 75 43 68 43 57 Z"
        fill={shieldFill}
        stroke={gold}
        strokeWidth="1.8"
      />

      {/* Bold G Monograph */}
      <text
        x="60"
        y="63"
        textAnchor="middle"
        fill={letterFill}
        fontSize="26"
        fontWeight="800"
        fontFamily="Georgia, serif"
      >
        G
      </text>

      {/* EST. 2025 Ribbon */}
      <rect x="42" y="75.5" width="36" height="10.5" rx="3" fill={gold} />
      <text
        x="60"
        y="83"
        textAnchor="middle"
        fill="#252B59"
        fontSize="6.4"
        fontWeight="800"
        fontFamily="Poppins, sans-serif"
        letterSpacing="0.5"
      >
        EST. 2025
      </text>
    </svg>
  );
}
