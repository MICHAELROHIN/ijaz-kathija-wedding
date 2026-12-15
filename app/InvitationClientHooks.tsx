"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __WEDDING_CONFIG__?: {
      couple?: {
        bride?: string;
        groom?: string;
        date?: string;
        venue?: string;
        whatsapp?: string;
        hashtag?: string;
      };
      invite?: {
        blessing?: string;
        brideFather?: string;
        brideMother?: string;
        groomFather?: string;
        groomMother?: string;
        showGrandparents?: boolean;
        brideGF?: string;
        brideGM?: string;
        groomGF?: string;
        groomGM?: string;
        parentsOrder?: string;
      };
      events?: unknown[];
      story?: {
        show?: boolean;
        customHashtag?: string;
        tags?: string[];
      };
      gallery?: {
        show?: boolean;
        layout?: string;
        photos?: string[];
      };
      thingsToKnow?: unknown[];
      rsvp?: {
        mode?: string;
        heading?: string;
        subtext?: string;
        btnText?: string;
        whatsapp?: string;
      };
      music?: {
        enabled?: boolean;
        src?: string;
        name?: string;
      };
      calendarUrls?: {
        google?: string;
        apple?: string;
      };
    };
  }
}

export default function InvitationClientHooks() {
  useEffect(() => {
    const cfg = window.__WEDDING_CONFIG__;
    if (cfg && cfg.invite && cfg.invite.parentsOrder === "groom_first") {
      const bEl = document.getElementById("iBrideParents");
      const gEl = document.getElementById("iGroomParents");
      if (bEl) {
        const em = bEl.closest(".fam-parents")?.querySelector("em");
        if (em) em.textContent = "Son of";
      }
      if (gEl) {
        const em2 = gEl.closest(".fam-parents")?.querySelector("em");
        if (em2) em2.textContent = "Daughter of";
      }
      const t10Roles = document.querySelectorAll(".inv-parents .inv-parent-role");
      if (t10Roles.length >= 2) {
        t10Roles[0].textContent = "Son of";
        t10Roles[1].textContent = "Daughter of";
      }
    }

    const handleAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const targetEl = e.target as HTMLElement | null;
      const link = targetEl?.closest ? targetEl.closest('a[href^="#"]') : null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (!href || href === "#") return;
      let id = href.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // ignore decode error
      }
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  return null;
}
