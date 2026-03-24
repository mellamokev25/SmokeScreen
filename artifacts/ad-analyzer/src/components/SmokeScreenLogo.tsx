import { motion } from "framer-motion";

interface SmokeScreenLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function SmokeScreenLogo({ size = "md", showText = true }: SmokeScreenLogoProps) {
  const iconSize = size === "sm" ? 28 : size === "lg" ? 56 : 36;
  const textClass = size === "sm" ? "text-lg" : size === "lg" ? "text-4xl" : "text-2xl";

  return (
    <div className="flex items-center gap-2">
      <div style={{ width: iconSize, height: iconSize }} className="relative flex-shrink-0">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          width={iconSize}
          height={iconSize}
        >
          <defs>
            <radialGradient id="smokeGrad" cx="30%" cy="60%" r="70%">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="50%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#4f46e5" />
            </radialGradient>
            <filter id="smokeBlur">
              <feGaussianBlur stdDeviation="0.6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Main smoke shape - rising puff */}
          <path
            d="M8 28 C8 28, 10 22, 14 20 C12 16, 14 12, 18 12 C17 8, 20 6, 23 8 C25 6, 29 7, 29 11 C33 11, 34 15, 32 18 C35 19, 36 23, 34 26 C36 27, 37 30, 35 32 L10 32 C7 31, 6 29, 8 28Z"
            fill="url(#smokeGrad)"
            opacity="0.9"
          />

          {/* Smoke wisps drifting right */}
          <motion.path
            d="M30 20 C33 19, 36 17, 38 15 C39 14, 39 13, 38 12"
            stroke="#a78bfa"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
            animate={{ x: [0, 2, 0], opacity: [0.7, 0.3, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M32 24 C35 23, 38 22, 40 20"
            stroke="#c4b5fd"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.5"
            animate={{ x: [0, 3, 0], opacity: [0.5, 0.2, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
          <motion.path
            d="M28 17 C31 15, 35 13, 37 11"
            stroke="#8b5cf6"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.4"
            animate={{ x: [0, 2.5, 0], opacity: [0.4, 0.1, 0.4] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />

          {/* Eye/lens shape in the smoke - representing insight */}
          <ellipse cx="20" cy="22" rx="7" ry="5" fill="rgba(0,0,0,0.3)" />
          <circle cx="20" cy="22" r="3.5" fill="white" opacity="0.9" />
          <circle cx="20" cy="22" r="2" fill="#4f46e5" />
          <circle cx="21" cy="21" r="0.7" fill="white" />
        </svg>
      </div>

      {showText && (
        <span
          className={`font-extrabold tracking-tight ${textClass} bg-gradient-to-r from-violet-300 via-violet-400 to-indigo-400 bg-clip-text text-transparent`}
          style={{ fontFamily: "var(--font-sans)" }}
        >
          SmokeScreen
        </span>
      )}
    </div>
  );
}
