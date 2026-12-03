"use client";

import React from "react";

export function AuspiciousEmblem({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldCrestGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#946D22" />
          <stop offset="45%" stopColor="#E6C677" />
          <stop offset="100%" stopColor="#9E7324" />
        </linearGradient>
      </defs>

      {/* Outer Mandala Scallop Ring */}
      <circle cx="60" cy="60" r="52" stroke="url(#goldCrestGrad)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
      <circle cx="60" cy="60" r="45" stroke="#6E1A27" strokeWidth="1" opacity="0.35" />

      {/* 12 radiating mandala petals */}
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 60 60)`}>
          <path
            d="M60 10 C63 17, 63 23, 60 27 C57 23, 57 17, 60 10Z"
            fill="url(#goldCrestGrad)"
            opacity="0.8"
          />
        </g>
      ))}

      {/* Inner Sacred Lotus & Kalasham */}
      <circle cx="60" cy="60" r="29" fill="#FAF4E8" stroke="url(#goldCrestGrad)" strokeWidth="1.6" />
      {/* Lotus base */}
      <path
        d="M60 40 C65 48, 70 55, 60 66 C50 55, 55 48, 60 40Z"
        fill="#6E1A27"
      />
      <path
        d="M44 50 C52 52, 57 58, 57 66 C48 64, 44 57, 44 50Z"
        fill="#D65A7B"
        opacity="0.88"
      />
      <path
        d="M76 50 C68 52, 63 58, 63 66 C72 64, 76 57, 76 50Z"
        fill="#D65A7B"
        opacity="0.88"
      />
      {/* Sacred Pot / Kumbham Base */}
      <path
        d="M49 69 H71 C70 76, 66 81, 60 81 C54 81, 50 76, 49 69Z"
        fill="url(#goldCrestGrad)"
      />
      <path d="M51 67 H69" stroke="#6E1A27" strokeWidth="1.5" strokeLinecap="round" />
      {/* Flame / Diya Tip */}
      <path d="M60 32 C62 35, 62 38, 60 40 C58 38, 58 35, 60 32Z" fill="#E7CB83" />
    </svg>
  );
}

export function FloralSectionDivider({
  variant = "gold",
  className = "",
}: {
  variant?: "gold" | "maroon";
  className?: string;
}) {
  const strokeColor = variant === "maroon" ? "#6E1A27" : "#C99E46";
  const accentColor = variant === "maroon" ? "#C99E46" : "#D65A7B";

  return (
    <div className={`flex items-center justify-center gap-3 w-full max-w-md mx-auto my-4 ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C99E46]/70 to-[#C99E46]" />
      <svg viewBox="0 0 120 36" className="w-24 h-7 shrink-0" fill="none">
        <path
          d="M12 18 Q30 10 46 18 Q30 26 12 18Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          fill={strokeColor}
          fillOpacity="0.12"
        />
        <path
          d="M108 18 Q90 10 74 18 Q90 26 108 18Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          fill={strokeColor}
          fillOpacity="0.12"
        />
        <circle cx="60" cy="18" r="6" fill={accentColor} opacity="0.85" />
        <circle cx="60" cy="18" r="9.5" stroke={strokeColor} strokeWidth="1.1" strokeDasharray="2 2" />
        <circle cx="48" cy="18" r="2.2" fill={strokeColor} />
        <circle cx="72" cy="18" r="2.2" fill={strokeColor} />
        <path d="M60 5 L63 11 L60 13 L57 11 Z" fill={strokeColor} />
        <path d="M60 31 L63 25 L60 23 L57 25 Z" fill={strokeColor} />
      </svg>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C99E46]/70 to-[#C99E46]" />
    </div>
  );
}

export function CornerFiligree({
  position,
  className = "",
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const rotationMap = {
    "top-left": "rotate-0",
    "top-right": "rotate-90",
    "bottom-right": "rotate-180",
    "bottom-left": "-rotate-90",
  };

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={`w-12 h-12 sm:w-16 sm:h-16 pointer-events-none ${rotationMap[position]} ${className}`}
      aria-hidden="true"
    >
      <path d="M4 4 H56 C44 10, 36 16, 26 18 C16 20, 10 36, 4 56 Z" fill="#C99E46" fillOpacity="0.08" />
      <path d="M6 6 H60" stroke="#C99E46" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M6 6 V60" stroke="#C99E46" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 12 H44" stroke="#946D22" strokeWidth="0.9" strokeOpacity="0.65" />
      <path d="M12 12 V44" stroke="#946D22" strokeWidth="0.9" strokeOpacity="0.65" />
      <circle cx="16" cy="16" r="4.5" fill="#D65A7B" fillOpacity="0.75" />
      <circle cx="16" cy="16" r="7" stroke="#C99E46" strokeWidth="1" />
      <path d="M26 11 C31 15, 31 21, 25 24 C21 20, 22 14, 26 11Z" fill="#385E34" fillOpacity="0.65" />
      <path d="M11 26 C15 31, 21 31, 24 25 C20 21, 14 22, 11 26Z" fill="#385E34" fillOpacity="0.65" />
    </svg>
  );
}

export function HangingFloralGarlands() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-between overflow-hidden px-1 sm:px-6" aria-hidden="true">
      {/* Left Cascading Rose & Jasmine Garland */}
      <svg viewBox="0 0 260 220" className="w-36 sm:w-56 md:w-64 h-auto animate-sway-slow drop-shadow-md">
        <defs>
          <radialGradient id="roseL1" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#F9CED9" />
            <stop offset="55%" stopColor="#DF6787" />
            <stop offset="100%" stopColor="#A82D50" />
          </radialGradient>
        </defs>
        {/* Main vine arch */}
        <path d="M0 0 Q95 25 185 85" stroke="#385E34" strokeWidth="3.5" fill="none" />
        <path d="M22 0 Q60 75 48 165" stroke="#4D7747" strokeWidth="2.2" fill="none" strokeDasharray="1 0" />
        <path d="M78 14 Q105 90 95 190" stroke="#4D7747" strokeWidth="2" fill="none" />
        <path d="M135 45 Q150 110 142 162" stroke="#5A8654" strokeWidth="1.8" fill="none" />

        {/* Hanging Jasmine & Leaves */}
        {[35, 62, 92, 122, 152].map((y, idx) => (
          <g key={`l1-${idx}`}>
            <ellipse cx={48 + (idx % 2 === 0 ? -7 : 7)} cy={y} rx="7" ry="3.5" transform={`rotate(${idx % 2 === 0 ? -30 : 30} ${48} ${y})`} fill="#4D7747" />
            <circle cx={49} cy={y + 8} r="4.5" fill="#FFFDF7" stroke="#E8DEC8" strokeWidth="0.6" />
          </g>
        ))}
        {[55, 85, 118, 148, 178].map((y, idx) => (
          <g key={`l2-${idx}`}>
            <ellipse cx={96 + (idx % 2 === 0 ? -6 : 6)} cy={y} rx="6.5" ry="3" transform={`rotate(${idx % 2 === 0 ? -25 : 25} ${96} ${y})`} fill="#385E34" />
            <circle cx={96} cy={y + 6} r="4" fill="#FFFDF7" />
          </g>
        ))}

        {/* Lush Rose Blossoms */}
        <circle cx="38" cy="24" r="16" fill="url(#roseL1)" />
        <circle cx="38" cy="24" r="8" fill="#B5385A" opacity="0.45" />
        <circle cx="78" cy="36" r="19" fill="url(#roseL1)" />
        <circle cx="78" cy="36" r="9" fill="#A82D50" opacity="0.4" />
        <circle cx="122" cy="52" r="15" fill="url(#roseL1)" />
        <circle cx="164" cy="74" r="12" fill="url(#roseL1)" />
        <circle cx="48" cy="166" r="9" fill="url(#roseL1)" />
        <circle cx="95" cy="192" r="10" fill="url(#roseL1)" />
        {/* Gold bell droplets */}
        <circle cx="142" cy="165" r="4" fill="#D4AC4B" />
      </svg>

      {/* Right Cascading Rose & Jasmine Garland (mirrored) */}
      <svg viewBox="0 0 260 220" className="w-36 sm:w-56 md:w-64 h-auto animate-sway-delayed drop-shadow-md -scale-x-100">
        <path d="M0 0 Q95 25 185 85" stroke="#385E34" strokeWidth="3.5" fill="none" />
        <path d="M22 0 Q60 75 48 165" stroke="#4D7747" strokeWidth="2.2" fill="none" />
        <path d="M78 14 Q105 90 95 190" stroke="#4D7747" strokeWidth="2" fill="none" />
        <path d="M135 45 Q150 110 142 162" stroke="#5A8654" strokeWidth="1.8" fill="none" />
        {[35, 62, 92, 122, 152].map((y, idx) => (
          <g key={`r1-${idx}`}>
            <ellipse cx={48 + (idx % 2 === 0 ? -7 : 7)} cy={y} rx="7" ry="3.5" transform={`rotate(${idx % 2 === 0 ? -30 : 30} ${48} ${y})`} fill="#4D7747" />
            <circle cx={49} cy={y + 8} r="4.5" fill="#FFFDF7" stroke="#E8DEC8" strokeWidth="0.6" />
          </g>
        ))}
        {[55, 85, 118, 148, 178].map((y, idx) => (
          <g key={`r2-${idx}`}>
            <ellipse cx={96 + (idx % 2 === 0 ? -6 : 6)} cy={y} rx="6.5" ry="3" transform={`rotate(${idx % 2 === 0 ? -25 : 25} ${96} ${y})`} fill="#385E34" />
            <circle cx={96} cy={y + 6} r="4" fill="#FFFDF7" />
          </g>
        ))}
        <circle cx="38" cy="24" r="16" fill="url(#roseL1)" />
        <circle cx="78" cy="36" r="19" fill="url(#roseL1)" />
        <circle cx="122" cy="52" r="15" fill="url(#roseL1)" />
        <circle cx="164" cy="74" r="12" fill="url(#roseL1)" />
        <circle cx="48" cy="166" r="9" fill="url(#roseL1)" />
        <circle cx="95" cy="192" r="10" fill="url(#roseL1)" />
        <circle cx="142" cy="165" r="4" fill="#D4AC4B" />
      </svg>
    </div>
  );
}
