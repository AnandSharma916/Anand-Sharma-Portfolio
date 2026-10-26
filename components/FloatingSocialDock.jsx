"use client";

import { useState } from "react";
import { FaLinkedinIn, FaGithub, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { profile } from "@/lib/data";

/**
 * FloatingSocialDock:
 * Sleek vertical social & contact dock docked to the right edge of the viewport.
 * Features:
 * - LinkedIn, GitHub, Email, and Phone (Twitter explicitly excluded as requested)
 * - Rounded left tab dock styling matching user reference screenshot
 * - Smooth slide-out tooltips on hover
 * - High z-index (z-40) below modals, perfectly placed above the bottom WhatsApp button
 */
export default function FloatingSocialDock() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const cleanPhone = (profile.phone || "+919479454314").replace(/[^\d+]/g, "");

  const items = [
    {
      id: "linkedin",
      label: "LinkedIn",
      sublabel: "in/anandsharma916",
      href: "https://www.linkedin.com/in/anandsharma916/",
      icon: FaLinkedinIn,
      iconColor: "text-[#0a66c2] group-hover:text-white",
      hoverBg: "hover:bg-[#0a66c2]",
      activeGlow: "rgba(10, 102, 194, 0.4)",
    },
    {
      id: "github",
      label: "GitHub",
      sublabel: "@anandsharma916",
      href: "https://github.com/anandsharma916",
      icon: FaGithub,
      iconColor: "text-white group-hover:text-white",
      hoverBg: "hover:bg-[#24292e]",
      activeGlow: "rgba(255, 255, 255, 0.3)",
    },
    {
      id: "email",
      label: "Email",
      sublabel: profile.email || "anandkpp2023@gmail.com",
      href: `mailto:${profile.email || "anandkpp2023@gmail.com"}`,
      icon: FaEnvelope,
      iconColor: "text-[#ea4335] group-hover:text-white",
      hoverBg: "hover:bg-[#ea4335]",
      activeGlow: "rgba(234, 67, 53, 0.4)",
    },
    {
      id: "phone",
      label: "Call",
      sublabel: profile.phone || "+91 94794 54314",
      href: `tel:${cleanPhone}`,
      icon: FaPhoneAlt,
      iconColor: "text-[#10b981] group-hover:text-white",
      hoverBg: "hover:bg-[#10b981]",
      activeGlow: "rgba(16, 185, 129, 0.4)",
    },
  ];

  return (
    <aside
      aria-label="Social and contact links"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2 select-none"
    >
      {items.map((item, idx) => {
        const Icon = item.icon;
        const isHovered = hoveredIdx === idx;

        return (
          <div
            key={item.id}
            className="relative flex items-center justify-end"
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {/* Slide-out tooltip to the left of the button */}
            <div
              className={`pointer-events-none absolute right-[100%] mr-2.5 hidden sm:flex items-center gap-2 rounded-xl border border-white/10 bg-[#0c121b]/95 px-3 py-1.5 shadow-2xl backdrop-blur-md transition-all duration-200 ${
                isHovered
                  ? "translate-x-0 opacity-100"
                  : "translate-x-2 opacity-0"
              }`}
            >
              <span className="font-display text-xs font-semibold text-white whitespace-nowrap">
                {item.label}
              </span>
              <span className="text-[10px] font-mono text-ink-muted whitespace-nowrap">
                {item.sublabel}
              </span>
            </div>

            {/* Dock Tab Button (docked flush against right screen edge) */}
            <a
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              className={`group flex h-9 w-9 xs:h-10 xs:w-10 sm:h-11 sm:w-11 items-center justify-center rounded-l-xl border-y border-l border-white/[0.12] bg-[#0e1622]/95 shadow-[0_8px_20px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all duration-200 ${item.hoverBg} hover:-translate-x-1 active:scale-95`}
              style={{
                boxShadow: isHovered
                  ? `0 0 20px ${item.activeGlow}, 0 8px 24px rgba(0,0,0,0.7)`
                  : undefined,
              }}
            >
              <Icon
                className={`transition-colors duration-200 text-[14px] xs:text-[16px] sm:text-[18px] ${item.iconColor}`}
              />
            </a>
          </div>
        );
      })}
    </aside>
  );
}
