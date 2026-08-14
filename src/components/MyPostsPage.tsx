"use client";

import { motion } from "motion/react";
import Image from "next/image";

const MP = "/assets/MyPosts";

// Figma poster images (expire ~7 days)
const IMG_INTERSTELLAR = "https://www.figma.com/api/mcp/asset/ae0be87f-7f8e-41f7-bef8-dc6f3a334dc2.png";
const IMG_DUNE         = "https://www.figma.com/api/mcp/asset/de913cc9-85ec-4968-b895-58bd76f4e8f3.png";
const IMG_SPIDERMAN    = "https://www.figma.com/api/mcp/asset/2b88a8c0-8955-4bbd-8157-3b0180664af2.png";

interface MyPostsPageProps {
  onBack: () => void;
  onCreatePost?: () => void;
}

// ── Status badge ─────────────────────────────────────────────
function StatusBadge({ label, variant }: { label: string; variant: "active" | "completed" | "full" }) {
  const styles = {
    active:    { bg: "rgba(94,88,16,0.3)",  color: "#fff9e4" },
    completed: { bg: "#302936",              color: "#b0a8b4" },
    full:      { bg: "rgba(167,1,56,0.2)",   color: "#ff6e84" },
  }[variant];
  return (
    <span
      className="px-2 py-[2px] rounded-full text-[10.4px] font-semibold tracking-[1.04px] uppercase h-[22px] flex items-center"
      style={{ background: styles.bg, color: styles.color, fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >
      {label}
    </span>
  );
}

// ── Right badge (Requests / Joined) ──────────────────────────
function RightBadge({ iconSrc, iconW, iconH, label, bg, color }: {
  iconSrc: string; iconW: number; iconH: number;
  label: string; bg: string; color: string;
}) {
  return (
    <div
      className="h-[22.39px] flex items-center gap-1.5 px-2 rounded-full"
      style={{ background: bg }}
    >
      <div className="relative shrink-0" style={{ width: iconW, height: iconH }}>
        <Image src={iconSrc} alt="" fill className="object-contain" />
      </div>
      <span className="text-[9.6px] font-semibold" style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color }}>
        {label}
      </span>
    </div>
  );
}

// ── Tag chip ─────────────────────────────────────────────────
function Chip({ iconSrc, iconW, iconH, label, muted = false }: {
  iconSrc: string; iconW: number; iconH: number;
  label: string; muted?: boolean;
}) {
  return (
    <div
      className="flex items-center gap-1 px-3 rounded-full self-stretch"
      style={{
        background: muted ? "rgba(48,41,54,0.5)" : "#302936",
        paddingTop: "3.5px",
        paddingBottom: "4.11px",
      }}
    >
      <div className="relative shrink-0" style={{ width: iconW, height: iconH }}>
        <Image src={iconSrc} alt="" fill className="object-contain" />
      </div>
      <span
        className="text-[10.4px] font-semibold"
        style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: muted ? "#b0a8b4" : "#c8b1f0" }}
      >
        {label}
      </span>
    </div>
  );
}

// ── Post card ────────────────────────────────────────────────
function PostCard({
  poster,
  status,
  title,
  date,
  time,
  chips,
  rightBadge,
  muted = false,
  sticker,
}: {
  poster: string;
  status: { label: string; variant: "active" | "completed" | "full" };
  title: string;
  date: string;
  time?: string;
  chips: { iconSrc: string; iconW: number; iconH: number; label: string; muted?: boolean }[];
  rightBadge?: { iconSrc: string; iconW: number; iconH: number; label: string; bg: string; color: string };
  muted?: boolean;
  sticker?: {
    color: string;
    iconSrc: string;
    iconW: number;
    iconH: number;
    position: "top-right" | "bottom-left";
    borderBottom?: string;
  };
}) {
  return (
    <div className="relative w-full">
      {/* Sticker decoration */}
      {sticker && (
        <div
          className="absolute z-10"
          style={{
            ...(sticker.position === "top-right"
              ? { right: "-12.46px", top: "-16.47px" }
              : { bottom: "-17.77px", left: "-21.21px" }),
            transform: sticker.position === "top-right" ? "rotate(12deg)" : "rotate(-12deg)",
          }}
        >
          <div
            className="flex items-center justify-center"
            style={{
              width: sticker.position === "bottom-left" ? 56 : 48,
              height: sticker.position === "bottom-left" ? 56 : 48,
              borderRadius: 48,
              background: sticker.color,
              boxShadow: "0 10px 25px -5px rgba(254,151,185,0.3)",
              ...(sticker.borderBottom ? { borderBottom: sticker.borderBottom } : {}),
            }}
          >
            <div className="relative" style={{ width: sticker.iconW, height: sticker.iconH }}>
              <Image src={sticker.iconSrc} alt="" fill className="object-contain" />
            </div>
          </div>
        </div>
      )}

      <div
        className="bg-[#1d1821] rounded-[32px] overflow-hidden flex gap-4 items-start p-[21px]"
        style={{
          border: "1px solid rgba(75,70,79,0.1)",
          opacity: muted ? 0.8 : 1,
        }}
      >
        {/* Poster thumbnail */}
        <div
          className="relative w-24 h-36 rounded-[6px] overflow-hidden shrink-0"
          style={{ boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
        >
          <img
            src={poster}
            alt={title}
            className={`absolute w-[150%] h-full object-cover ${muted ? "grayscale" : ""}`}
            style={{ left: "-25%" }}
          />
          {muted && (
            <div className="absolute inset-0 bg-white/30 mix-blend-saturation" />
          )}
        </div>

        {/* Info column */}
        <div className="flex-1 min-w-0 flex flex-col justify-between" style={{ height: 144 }}>
          {/* Top: status + right badge + title + date */}
          <div className="flex flex-col gap-[3px]">
            {/* Status row */}
            <div className="flex items-start justify-between w-full">
              <StatusBadge label={status.label} variant={status.variant} />
              <div className="flex items-center gap-2">
                {rightBadge && (
                  <RightBadge
                    iconSrc={rightBadge.iconSrc}
                    iconW={rightBadge.iconW}
                    iconH={rightBadge.iconH}
                    label={rightBadge.label}
                    bg={rightBadge.bg}
                    color={rightBadge.color}
                  />
                )}
                {/* Edit button */}
                <button className="w-7 h-7 rounded-full bg-[#302936] flex items-center justify-center shrink-0"
                  style={{ opacity: muted ? 0.5 : 1 }}>
                  <Image src="/assets/ProfileStep4/pencil.svg" alt="Edit" width={10} height={10} className="object-contain" />
                </button>
              </div>
            </div>

            {/* Title */}
            <p className="text-[18px] font-normal text-[#faf0fd] leading-[22.5px] mt-0.5"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {title}
            </p>

            {/* Date / time */}
            <div className="flex items-center gap-2 mt-[5px]">
              <div className="relative w-[10.5px] h-[11.667px] shrink-0">
                <Image src={`${MP}/calender.svg`} alt="" fill className="object-contain" />
              </div>
              <span className="text-[12px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                {date}
              </span>
              {time && (
                <>
                  <span className="text-[16px] text-[#4b464f] leading-none">•</span>
                  <span className="text-[12px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                    {time}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Bottom: chips */}
          <div className="flex items-center gap-2 mt-3">
            {chips.map(c => (
              <Chip
                key={c.label}
                iconSrc={c.iconSrc}
                iconW={c.iconW}
                iconH={c.iconH}
                label={c.label}
                muted={c.muted}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────
export default function MyPostsPage({ onBack, onCreatePost }: MyPostsPageProps) {
  return (
    <div className="relative w-full min-h-screen bg-[#110d15]">

      {/* ── Sticky header ── */}
      <div
        className="sticky top-0 z-20 flex items-center gap-4 px-6 py-4"
        style={{
          backdropFilter: "blur(32px)",
          background: "rgba(17,13,21,0.4)",
        }}
      >
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1d1821]"
        >
          <div className="relative w-4 h-4">
            <Image src={`${MP}/backarrow.svg`} alt="Back" fill className="object-contain" />
          </div>
        </button>
        <div>
          <h1
            className="text-[24px] font-extrabold tracking-[-1.2px] text-[#fe97b9]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            My Posts
          </h1>
          <p className="text-[12px] text-[#fff9e4] opacity-80"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            Manage your movie plans
          </p>
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div className="flex flex-col gap-6 px-5 pt-[30px] pb-32 max-w-[512px] mx-auto">

        {/* Decorative star top-right */}
        <div className="absolute right-[-10px] top-[50px] pointer-events-none opacity-20" style={{ transform: "rotate(12deg)" }}>
          <div className="relative w-[118px] h-[120px]">
            <Image src={`${MP}/star.svg`} alt="" fill className="object-contain" />
          </div>
        </div>

        {/* ── Card 1: Active — Interstellar Night ── */}
        <PostCard
          poster={IMG_INTERSTELLAR}
          status={{ label: "Active", variant: "active" }}
          title="Interstellar Night"
          date="Sat, 24 Oct"
          time="8:00 PM"
          chips={[
            { iconSrc: `${MP}/group.svg`,     iconW: 12.833, iconH: 9.333, label: "Group" },
            { iconSrc: `${MP}/moviereel.svg`,  iconW: 9.333,  iconH: 10.5,  label: "In-Theater" },
          ]}
          rightBadge={{ iconSrc: `${MP}/heart.svg`, iconW: 10, iconH: 9.175, label: "5 Requests", bg: "rgba(254,151,185,0.2)", color: "#fe97b9" }}
          sticker={{
            color: "#fff9e4",
            iconSrc: `${MP}/ticket.svg`,
            iconW: 20, iconH: 16,
            position: "top-right",
          }}
        />

        {/* ── Card 2: Completed — Dune: Part Two ── */}
        <PostCard
          poster={IMG_DUNE}
          status={{ label: "Completed", variant: "completed" }}
          title="Dune: Part Two"
          date="Fri, 12 Oct"
          chips={[
            { iconSrc: `${MP}/duo.svg`,    iconW: 13,     iconH: 10,    label: "Duo",    muted: true },
            { iconSrc: `${MP}/pc&mbl.svg`, iconW: 11.667, iconH: 9.333, label: "Online", muted: true },
          ]}
          muted
        />

        {/* ── History Lane divider ── */}
        <div className="relative flex items-center justify-center py-4">
          <div
            className="w-full h-12 rounded-[48px] overflow-hidden flex items-center opacity-30"
            style={{ background: "#231d28" }}
          >
            {[0,1,2,3,4,5].map(i => (
              <div key={i} className="w-10 h-10 rounded-[2px] bg-[#302936] mx-2 shrink-0"
                style={{ borderLeft: "4px dashed #110d15", borderRight: "4px dashed #110d15" }} />
            ))}
          </div>
          <div
            className="absolute px-6 py-2 rounded-full flex items-center"
            style={{ backdropFilter: "blur(6px)", background: "rgba(17,13,21,0.8)" }}
          >
            <span className="text-[12px] font-semibold tracking-[1.2px] uppercase text-[#e9df8a]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              History Lane
            </span>
          </div>
        </div>

        {/* ── Card 3: Full — Spider-Man ── */}
        <PostCard
          poster={IMG_SPIDERMAN}
          status={{ label: "Full", variant: "full" }}
          title={"Across the Spider-Verse"}
          date="Sun, 25 Oct"
          time="6:30 PM"
          chips={[
            { iconSrc: `${MP}/group.svg`,    iconW: 14,     iconH: 7,    label: "Mega" },
            { iconSrc: `${MP}/moviereel.svg`, iconW: 9.333, iconH: 10.5, label: "IMAX" },
          ]}
          rightBadge={{ iconSrc: `${MP}/star.svg`, iconW: 10, iconH: 9.5, label: "12 Joined", bg: "rgba(214,190,255,0.2)", color: "#d6beff" }}
          sticker={{
            color: "#fde68a",
            iconSrc: `${MP}/icon.svg`,
            iconW: 25, iconH: 20,
            position: "bottom-left",
            borderBottom: "4px solid #f59e0b",
          }}
        />
      </div>

      {/* ── FAB ── */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        onClick={onCreatePost}
        className="fixed right-6 bottom-8 z-40 w-12 h-12 rounded-full flex items-center justify-center"
        style={{
          backgroundImage: "linear-gradient(135deg, #fe97b9, #e582a4)",
          boxShadow: "0 10px 25px -5px rgba(254,151,185,0.3)",
        }}
      >
        <div className="relative w-[14.961px] h-[14.961px]">
          <Image src={`${MP}/plus.svg`} alt="Add" fill className="object-contain" />
        </div>
      </motion.button>
    </div>
  );
}
