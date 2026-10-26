"use client";

/**
 * Purple 4-point sparkle star matching the exact user screenshot:
 * - Slender 4-point star with curved concave flanks
 * - Deep electric purple (#a855f7) body with vibrant radiant glow
 * - Companion light-purple dot beside the lower-left point
 */
export function PurpleStarIcon({
  className = "w-6 h-6",
  color = "#a855f7",
  dotColor = "#c084fc",
  style = {},
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Exact 4-point curved sparkle star matching screenshot */}
      <path
        d="M50 4 C50 34 64 50 98 50 C64 50 50 66 50 96 C50 66 36 50 2 50 C36 50 50 34 50 4 Z"
        fill={color}
      />
      {/* Companion celestial dot near lower-left arm as seen in screenshot */}
      <circle cx="44.5" cy="74.5" r="3.6" fill={dotColor} />
    </svg>
  );
}

/**
 * FloatingPurpleStars component:
 * Spawns multiple instances of the requested purple star icon across the Hero section.
 * Each star continuously MOVES along multi-axis floating trajectories AND continuously ROTATES 360 degrees.
 */
export default function FloatingPurpleStars() {
  const stars = [
    {
      id: "star-1",
      size: 42,
      top: "14%",
      left: "8%",
      moveAnim: "starFloat1 14s ease-in-out infinite",
      spinAnim: "starSpinCw 12s linear infinite",
      glowAnim: "starPulseGlow 4s ease-in-out infinite",
      delay: "0s",
    },
    {
      id: "star-2",
      size: 34,
      top: "22%",
      right: "10%",
      moveAnim: "starFloat2 18s ease-in-out infinite",
      spinAnim: "starSpinCcw 15s linear infinite",
      glowAnim: "starPulseGlow 4.5s ease-in-out infinite",
      delay: "1.2s",
    },
    {
      id: "star-3",
      size: 48,
      top: "54%",
      right: "6%",
      moveAnim: "starFloat3 16s ease-in-out infinite",
      spinAnim: "starSpinCw 20s linear infinite",
      glowAnim: "starPulseGlow 5s ease-in-out infinite",
      delay: "2s",
    },
    {
      id: "star-4",
      size: 30,
      top: "62%",
      left: "10%",
      moveAnim: "starFloat4 20s ease-in-out infinite",
      spinAnim: "starSpinCcw 13s linear infinite",
      glowAnim: "starPulseGlow 3.8s ease-in-out infinite",
      delay: "0.5s",
    },
    {
      id: "star-5",
      size: 26,
      top: "8%",
      right: "32%",
      moveAnim: "starFloat5 13s ease-in-out infinite",
      spinAnim: "starSpinCw 9s linear infinite",
      glowAnim: "starPulseGlow 3.5s ease-in-out infinite",
      delay: "1.8s",
    },
    {
      id: "star-6",
      size: 38,
      top: "80%",
      left: "22%",
      moveAnim: "starFloat1 22s ease-in-out infinite reverse",
      spinAnim: "starSpinCw 16s linear infinite",
      glowAnim: "starPulseGlow 4.2s ease-in-out infinite",
      delay: "2.5s",
    },
    {
      id: "star-7",
      size: 28,
      top: "76%",
      right: "24%",
      moveAnim: "starFloat2 15s ease-in-out infinite reverse",
      spinAnim: "starSpinCcw 11s linear infinite",
      glowAnim: "starPulseGlow 4s ease-in-out infinite",
      delay: "0.8s",
    },
  ];

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none"
    >
      <style>{`
        @keyframes starFloat1 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          25% {
            transform: translate3d(32px, -28px, 0);
          }
          50% {
            transform: translate3d(55px, 18px, 0);
          }
          75% {
            transform: translate3d(18px, 40px, 0);
          }
        }

        @keyframes starFloat2 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          33% {
            transform: translate3d(-38px, 32px, 0);
          }
          66% {
            transform: translate3d(-20px, -38px, 0);
          }
        }

        @keyframes starFloat3 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(45px, -55px, 0);
          }
        }

        @keyframes starFloat4 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          25% {
            transform: translate3d(-28px, -32px, 0);
          }
          50% {
            transform: translate3d(-50px, 12px, 0);
          }
          75% {
            transform: translate3d(-18px, 44px, 0);
          }
        }

        @keyframes starFloat5 {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(34px, 48px, 0);
          }
        }

        @keyframes starSpinCw {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes starSpinCcw {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }

        @keyframes starPulseGlow {
          0%, 100% {
            filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.75)) drop-shadow(0 0 20px rgba(168, 85, 247, 0.4));
            opacity: 0.85;
          }
          50% {
            filter: drop-shadow(0 0 22px rgba(192, 132, 252, 1)) drop-shadow(0 0 40px rgba(168, 85, 247, 0.75));
            opacity: 1;
          }
        }
      `}</style>

      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute will-change-transform"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animation: s.moveAnim,
            animationDelay: s.delay,
          }}
        >
          <div
            className="w-full h-full will-change-transform"
            style={{
              animation: `${s.spinAnim}, ${s.glowAnim}`,
              animationDelay: s.delay,
            }}
          >
            <PurpleStarIcon className="w-full h-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
