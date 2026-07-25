"use client";

import React from "react";
import Image from "next/image";
import { Link2, ShieldCheck } from "lucide-react";
import { ITrack } from "@/types/training/tracks";
import { SECTION_MAX_WIDTH } from "@/utils/layout";

interface InstructorsProps {
  instructors: ITrack["published_instructors"];
  trackTitle: string;
}

const getDisplayName = (user: ITrack["published_instructors"][number]["user"]) => {
  const name = [user.first_name, user.last_name].filter(Boolean).join(" ").trim();
  return name || user.email.split("@")[0];
};

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

export default function Instructors({
  instructors,
  trackTitle,
}: InstructorsProps) {
  if (!instructors || instructors.length === 0) return null;

  return (
    <div
      style={{
        background: "#fff",
        backgroundImage:
          "radial-gradient(rgba(24,95,165,.04) 1px,transparent 1px),radial-gradient(circle at 100% 0%,rgba(79,183,154,.07),transparent 42%)",
        backgroundSize: "24px 24px,100% 100%",
        padding: "clamp(48px,6vw,72px) clamp(20px,4vw,52px)",
        borderBottom: "1px solid #E7E4DB",
      }}
    >
      <div
        data-reveal=""
        style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 48px" }}
      >
        <div
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontWeight: 500,
            fontSize: "12.5px",
            color: "#8B8982",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          {"// TAUGHT BY PRACTITIONERS"}
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: "clamp(27px, 3.6vw, 40px)",
            color: "#2C2C2A",
            letterSpacing: "-.02em",
            marginBottom: "16px",
            marginTop: 0,
          }}
        >
          Meet your instructors
        </h2>
        <div style={{ fontSize: "17px", color: "#5F5E5A", lineHeight: 1.6 }}>
          Practitioners teaching {trackTitle} from real production experience.
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "16px",
          maxWidth: SECTION_MAX_WIDTH,
          marginInline: "auto",
        }}
      >
        {instructors.map((instructor, i) => {
          const name = getDisplayName(instructor.user);

          return (
            <div
              key={instructor.id}
              data-reveal=""
              data-reveal-delay={String(i * 0.06)}
              className="hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(4,44,83,0.12)] hover:border-[#B5D4F4] transition-all duration-[220ms]"
              style={{
                background: "#fff",
                border: "1px solid #E7E4DB",
                borderRadius: "20px",
                padding: "28px 24px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "18px",
                height: "100%",
              }}
            >
              {/* Avatar + verified badge */}
              <div className="relative w-24 h-24">
                <div
                  className="relative w-full h-full rounded-2xl border-2 border-gray-100 shadow-sm overflow-hidden flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(140deg,#E6F1FB 0%,#DCEAF9 60%,#E1F5EE 100%)",
                    color: "#0C447C",
                    font: "600 30px 'Space Grotesk',sans-serif",
                  }}
                >
                  {instructor.profile_image ? (
                    <Image
                      src={instructor.profile_image}
                      alt={name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  ) : (
                    getInitials(name)
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-lg">
                  <div className="bg-[#00677D] rounded-full p-1">
                    <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              {/* Identity */}
              <div className="space-y-1.5">
                <h3
                  className="break-words"
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontWeight: 700,
                    fontSize: "20px",
                    color: "#00284F",
                    margin: 0,
                  }}
                >
                  {name}
                </h3>
                <p
                  style={{
                    font: "800 11.5px 'IBM Plex Sans',sans-serif",
                    color: "#00677D",
                    letterSpacing: ".12em",
                    textTransform: "uppercase",
                    margin: 0,
                  }}
                >
                  Instructor
                </p>
              </div>

              {/* Bio */}
              {instructor.description && (
                <p
                  style={{
                    fontSize: "14px",
                    color: "#5F5E5A",
                    lineHeight: 1.65,
                    margin: 0,
                    flex: 1,
                  }}
                >
                  {instructor.description}
                </p>
              )}

              {instructor.social_media_link && (
                <a
                  href={instructor.social_media_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#00677D] text-sm font-bold hover:gap-3 transition-all"
                >
                  View social <Link2 className="w-4 h-4 shrink-0" />
                </a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
