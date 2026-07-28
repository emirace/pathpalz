"use client";

import React, { useEffect, useState } from "react";
import { Compass, X } from "lucide-react";

const ENGINE_URL = "https://engine.pathpalz.com";
const DELAY_MS = 10000;
const DISMISSED_KEY = "pp_assessment_popup_dismissed";
const SHOWN_KEY = "pp_assessment_popup_shown";

type View = "hidden" | "modal" | "widget";

export function AssessmentPopup() {
  const [view, setView] = useState<View>("hidden");

  useEffect(() => {
    if (sessionStorage.getItem(DISMISSED_KEY)) return;

    // The modal only interrupts once per session. On later pages it comes
    // straight back as the floating widget instead of popping open again.
    const alreadyShown = Boolean(sessionStorage.getItem(SHOWN_KEY));

    const timer = setTimeout(
      () => {
        sessionStorage.setItem(SHOWN_KEY, "1");
        setView(alreadyShown ? "widget" : "modal");
      },
      alreadyShown ? 0 : DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, []);

  // Closing the modal collapses it into the floating widget rather than
  // removing it, so the assessment stays one click away.
  const collapseToWidget = () => setView("widget");

  const dismissForSession = () => {
    sessionStorage.setItem(DISMISSED_KEY, "1");
    setView("hidden");
  };

  const handleTakeAssessment = () => {
    window.open(ENGINE_URL, "_blank", "noopener,noreferrer");
    setView("widget");
  };

  if (view === "hidden") return null;

  if (view === "widget") {
    return (
      <div className="fixed bottom-5 left-5 z-45 flex items-center animate-[fadeSlideUp_.4s_ease_both]">
        <div className="relative animate-[floatY_5s_ease-in-out_infinite] motion-reduce:animate-none">
          <button
            type="button"
            onClick={() => setView("modal")}
            aria-label="Open course recommendation assessment"
            className="flex items-center gap-2.5 rounded-full bg-[#042C53] py-3 pl-3 pr-4 text-white shadow-[0_18px_44px_rgba(4,44,83,.4)] ring-1 ring-[#85B7EB]/30 hover:bg-[#0C447C] transition-colors duration-150"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#185FA5]">
              <Compass className="h-4.5 w-4.5" />
            </span>
            <span className="hidden text-[12.5px] font-semibold whitespace-nowrap sm:inline">
              Not sure which course?
            </span>
          </button>

          <button
            type="button"
            onClick={dismissForSession}
            aria-label="Dismiss"
            className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#5F5E5A] shadow-md ring-1 ring-black/5 hover:bg-[#F1EFE8] transition-colors duration-150"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={collapseToWidget}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 70,
        background: "rgba(2,16,33,.72)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        animation: "overlayIn .2s ease both",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "440px",
          boxShadow: "0 40px 90px rgba(0,0,0,.4)",
          animation: "scaleIn .38s cubic-bezier(.34,1.56,.64,1) both .06s",
          position: "relative",
          padding: "28px 24px 24px",
          textAlign: "center",
        }}
      >
        <button
          onClick={collapseToWidget}
          aria-label="Close"
          className="hover:bg-[#DFDDD3] transition-colors duration-150"
          style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: "#F1EFE8",
            border: "none",
            cursor: "pointer",
            fontSize: "16px",
            color: "#8A8981",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ×
        </button>

        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "16px",
            background: "#E6F1FB",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
          }}
        >
          <Compass style={{ width: "28px", height: "28px", color: "#185FA5" }} />
        </div>

        <div
          style={{
            font: "600 20px 'Space Grotesk',sans-serif",
            color: "#2C2C2A",
            marginBottom: "8px",
          }}
        >
          Not sure which course to choose?
        </div>

        <div
          style={{
            fontSize: "14.5px",
            color: "#5F5E5A",
            lineHeight: 1.55,
            marginBottom: "22px",
          }}
        >
          Take our 3-minute recommendation assessment and we&apos;ll match you
          with the training track that fits your goals.
        </div>

        <button
          onClick={handleTakeAssessment}
          className="hover:bg-[#0C447C] transition-colors duration-150"
          style={{
            width: "100%",
            font: "600 14.5px 'IBM Plex Sans',sans-serif",
            background: "#185FA5",
            color: "#fff",
            padding: "12px 14px",
            borderRadius: "9px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Take the 3-min assessment →
        </button>

        <button
          onClick={collapseToWidget}
          style={{
            marginTop: "10px",
            font: "500 13.5px 'IBM Plex Sans',sans-serif",
            color: "#8A8981",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
          }}
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}
