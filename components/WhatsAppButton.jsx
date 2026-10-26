"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { profile } from "@/lib/data";

/**
 * Premium Floating WhatsApp Button:
 * - Continuous liquid sonar wave ripples expanding non-stop ("wave continue")
 * - Twinkling golden sparkle attention badge ("timtimana")
 * - 100% mobile-responsive (320px to 4K ultrawide)
 * - 60fps GPU-accelerated transforms with zero CPU lag
 */
export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);

  const cleanPhone = (profile.phone || "+919479454314").replace(/[^\d]/g, "");
  const defaultMessage = encodeURIComponent(
    "Hi Anand, I came across your portfolio and would like to connect with you!"
  );
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${defaultMessage}`;

  return (
    <aside
      aria-label="Contact on WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5 sm:bottom-6 sm:right-6 select-none"
    >
      <style>{`
        /* Continuous Concentric Sonar Waves (wave continue) */
        @keyframes whatsappSonarWave {
          0% {
            transform: scale(0.95);
            opacity: 0.85;
          }
          40% {
            opacity: 0.55;
          }
          80% {
            opacity: 0.15;
          }
          100% {
            transform: scale(2.4);
            opacity: 0;
          }
        }

        /* Continuous Twinkling Sparkle Badge (timtimana) */
        @keyframes timtimaGlow {
          0%, 100% {
            transform: scale(0.9);
            opacity: 0.85;
            filter: drop-shadow(0 0 4px #fbbf24);
          }
          50% {
            transform: scale(1.22);
            opacity: 1;
            filter: drop-shadow(0 0 10px #f59e0b) drop-shadow(0 0 18px #fbbf24);
          }
        }

        @keyframes timtimaSparkle {
          0%, 100% {
            transform: rotate(0deg) scale(0.85);
            opacity: 0.7;
          }
          50% {
            transform: rotate(180deg) scale(1.25);
            opacity: 1;
          }
        }

        /* Subtle gentle breath shimmer on WhatsApp icon */
        @keyframes whatsappBreath {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
        }
      `}</style>

      {/* Desktop Tooltip on Hover */}
      <div
        className={`pointer-events-none hidden items-center gap-2 rounded-full border border-emerald-500/30 bg-[#0c131d]/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 shadow-xl backdrop-blur-md transition-all duration-300 sm:flex ${
          isHovered
            ? "translate-x-0 opacity-100"
            : "translate-x-2 opacity-0"
        }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <span>Chat on WhatsApp</span>
      </div>

      {/* Main Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Chat with Anand Sharma on WhatsApp"
        className="group relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#128c7e] via-[#25d366] to-[#25d366] text-white shadow-[0_4px_25px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-108 hover:shadow-[0_8px_35px_rgba(37,211,102,0.7)] active:scale-95 touch-manipulation"
      >
        {/* Continuous Concentric Sonar Waves (Ring 1) */}
        <span
          className="pointer-events-none absolute -inset-0.5 rounded-full bg-[#25d366] will-change-transform"
          style={{
            animation: "whatsappSonarWave 2.7s cubic-bezier(0.1, 0.45, 0.1, 1) infinite",
          }}
          aria-hidden="true"
        />

        {/* Continuous Concentric Sonar Waves (Ring 2 - Staggered 0.9s) */}
        <span
          className="pointer-events-none absolute -inset-0.5 rounded-full bg-[#25d366] will-change-transform"
          style={{
            animation: "whatsappSonarWave 2.7s cubic-bezier(0.1, 0.45, 0.1, 1) 0.9s infinite",
          }}
          aria-hidden="true"
        />

        {/* Continuous Concentric Sonar Waves (Ring 3 - Staggered 1.8s) */}
        <span
          className="pointer-events-none absolute -inset-0.5 rounded-full bg-[#25d366] will-change-transform"
          style={{
            animation: "whatsappSonarWave 2.7s cubic-bezier(0.1, 0.45, 0.1, 1) 1.8s infinite",
          }}
          aria-hidden="true"
        />

        {/* Continuous Twinkling Sparkle Badge (timtimana) on top-right */}
        <span
          className="pointer-events-none absolute -top-1 -right-1 z-20 flex h-4 w-4 sm:h-4.5 sm:w-4.5 items-center justify-center"
          aria-hidden="true"
        >
          {/* Pulsing outer aura ring */}
          <span
            className="absolute inset-0 rounded-full bg-amber-400 opacity-75"
            style={{ animation: "timtimaGlow 1.6s ease-in-out infinite" }}
          />
          {/* Golden solid center */}
          <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 shadow-[0_0_8px_#fbbf24]">
            {/* Spinning twinkling 4-point sparkle cross */}
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-2 w-2 text-amber-950"
              style={{ animation: "timtimaSparkle 2s linear infinite" }}
            >
              <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" />
            </svg>
          </span>
        </span>

        {/* Inner Radial Shine on Hover */}
        <span
          className="pointer-events-none absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />

        {/* WhatsApp Icon with smooth breathe */}
        <FaWhatsapp
          className="relative z-10 text-[28px] sm:text-[32px] drop-shadow-md transition-transform duration-300 group-hover:rotate-12"
          style={{ animation: "whatsappBreath 3s ease-in-out infinite" }}
        />
      </a>
    </aside>
  );
}
