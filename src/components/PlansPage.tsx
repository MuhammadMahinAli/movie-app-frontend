"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

const MP = "/assets/MyPosts";

// ── Type chip (Group / Duo / Online / In-Theater) ────────────
function TypeChip({ iconSrc, iconW, iconH, label, muted = false }: {
  iconSrc: string; iconW: number; iconH: number; label: string; muted?: boolean;
}) {
  return (
    <div
      className="flex items-center gap-1 px-3 rounded-full"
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

// ── Incoming card images (Figma, expire ~7 days) ──
const IMG_INTERSTELLAR = "https://www.figma.com/api/mcp/asset/5ab92faf-4e0b-47d6-8e4b-3f6df4b4ffea.png";
const IMG_NEON_NOIR    = "https://www.figma.com/api/mcp/asset/829a7f70-3f00-40d2-9443-e993593d4a4b.png";
const IMG_CLASSIC      = "https://www.figma.com/api/mcp/asset/09f927cb-e5a5-417f-a894-05229f424904.png";

// ── Sent card images + avatars ──
const IMG_DUNE         = "https://www.figma.com/api/mcp/asset/14b2da41-f38a-4f39-a357-8b375764b69e.png";
const AVT_SARAH        = "https://www.figma.com/api/mcp/asset/b9c0911b-84fa-4329-b25a-2826189a410c.png";
const IMG_INCEPTION    = "https://www.figma.com/api/mcp/asset/12e85827-53b3-40e4-81aa-80bb6dafcd9f.png";
const AVT_DAVID        = "https://www.figma.com/api/mcp/asset/8ab23853-56f0-4811-bef8-22962ed6d11a.png";
const IMG_POOR_THINGS  = "https://www.figma.com/api/mcp/asset/b41e4a41-0aaf-450c-875c-1b69eac1a634.png";

type Tab = "incoming" | "sent";

// ─────────────────────────────────────────────────────────────
// Shared bottom nav  (Plans tab active)
// ─────────────────────────────────────────────────────────────
const NAV = [
  { label: "Home",     icon: "home",              active: false },
  { label: "Friends",  icon: "group",             active: false },
  { label: "Plans",    icon: "confirmation_number",active: true  },
  { label: "Requests", icon: "person_add_alt",    active: false },
  { label: "Profile",  icon: "account_circle",    active: false },
];

function BottomNav({ onHome, onProfile }: { onHome?: () => void; onProfile?: () => void }) {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between px-[23px] py-[6px] rounded-tl-[48px] rounded-tr-[48px]"
      style={{
        backdropFilter: "blur(20px)",
        background: "rgba(29,24,33,0.9)",
        boxShadow: "0 -10px 40px rgba(0,0,0,0.5)",
      }}
    >
      {NAV.map(item => (
        <button
          key={item.label}
          onClick={
            item.label === "Home"    ? onHome    :
            item.label === "Profile" ? onProfile :
            undefined
          }
          className="flex flex-col items-center justify-center gap-[6px] h-[65px] w-[58px] rounded-full transition-all"
          style={item.active ? {
            backgroundImage: "linear-gradient(132deg, #fe97b9 0%, #e582a4 100%)",
            filter: "drop-shadow(0 0 7.5px rgba(254,151,185,0.4))",
          } : {}}
        >
          <span
            className="material-symbols-outlined"
            style={{
              fontSize: 18,
              color: item.active ? "#faf0fd" : "#d6beff",
              fontVariationSettings: "'FILL' 1",
            }}
          >{item.icon}</span>
          <span
            className="text-[10px] tracking-[0.25px]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: item.active ? "#faf0fd" : "#d6beff" }}
          >{item.label}</span>
        </button>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Badge pill
// ─────────────────────────────────────────────────────────────
function Badge({ label, variant }: { label: string; variant: "active"|"pending"|"approved"|"drafting"|"closed"|"not-selected" }) {
  const styles: Record<string, React.CSSProperties> = {
    active:       { background: "rgba(80,61,115,0.3)", border: "1px solid rgba(214,190,255,0.2)", color: "#d6beff" },
    pending:      { background: "rgba(255,249,228,0.2)", border: "1px solid rgba(255,249,228,0.3)", color: "#fff9e4" },
    approved:     { background: "rgba(254,151,185,0.2)", border: "1px solid rgba(254,151,185,0.4)", color: "#fe97b9" },
    drafting:     { background: "rgba(214,190,255,0.15)", border: "1px solid rgba(214,190,255,0.25)", color: "#d6beff" },
    closed:       { background: "rgba(75,70,79,0.3)", color: "#b0a8b4" },
    "not-selected":{ background: "rgba(75,70,79,0.3)", color: "#b0a8b4" },
  };
  return (
    <span
      className="flex items-center gap-1 px-3 py-[4px] rounded-full text-[12px] font-bold tracking-[1px] uppercase"
      style={{ fontFamily: "'Be Vietnam Pro', sans-serif", ...styles[variant] }}
    >
      {variant === "active" && <span className="w-2 h-2 rounded-full bg-[#d6beff] shrink-0" />}
      {variant === "approved" && <span style={{ fontSize: 10 }}>✦</span>}
      {label}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// Incoming tab content
// ─────────────────────────────────────────────────────────────
function IncomingTab({ onManageRequests }: { onManageRequests?: () => void }) {
  return (
    <div className="flex flex-col gap-6">

      {/* ── Card 1: Active — Interstellar Night ── */}
      <div className="relative">
        {/* HOTPICK sticker */}
        <div
          className="absolute right-4 top-[-12px] z-10 px-3 py-1 rounded-full text-[11px] font-bold tracking-[1.1px] uppercase"
          style={{
            background: "#fff9e4",
            color: "#676018",
            border: "1.5px solid #c8b400",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            transform: "rotate(2deg)",
          }}
        >HOTPICK</div>

        <div className="bg-[#1d1821] rounded-[48px] overflow-hidden p-5 flex flex-col gap-4">
          {/* Status row */}
          <div className="flex items-center justify-between">
            <Badge label="Active" variant="active" />
            <div className="flex items-center gap-2">
              <Badge label="Pending (3)" variant="pending" />
              <Badge label="Approved (2)" variant="approved" />
              {/* Edit */}
              <button className="w-7 h-7 rounded-full bg-[#29232f] flex items-center justify-center shrink-0">
                <Image src="/assets/ProfileStep4/pencil.svg" alt="Edit" width={10} height={10} className="object-contain" />
              </button>
            </div>
          </div>

          {/* Movie row */}
          <div className="flex gap-4 items-start">
            <div className="relative w-24 h-36 rounded-[32px] overflow-hidden shrink-0"
              style={{ boxShadow: "0 10px 15px -3px rgba(0,0,0,0.3)" }}>
              <img src={IMG_INTERSTELLAR} alt="" className="absolute inset-0 w-[150%] h-full left-[-25%] object-cover" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
            </div>
            <div className="flex-1 min-w-0 flex flex-col gap-2">
              <h3 className="text-[20px] font-extrabold tracking-[-0.5px] text-[#faf0fd]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Interstellar Night</h3>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined" style={{ fontSize: 13, color: "#b0a8b4" }}>calendar_today</span>
                  <span className="text-[14px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Sat, 24 Oct • 8:30 PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined" style={{ fontSize: 13, color: "#b0a8b4" }}>location_on</span>
                  <span className="text-[14px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Galaxy IMAX • Screen 4</span>
                </div>
              </div>
              {/* Type chips */}
              <div className="flex gap-2 mt-1">
                <TypeChip iconSrc={`${MP}/group.svg`}    iconW={12.833} iconH={9.333} label="Group" />
                <TypeChip iconSrc={`${MP}/moviereel.svg`} iconW={9.333}  iconH={10.5}  label="In-Theater" />
              </div>
            </div>
          </div>

          {/* Seat progress */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold tracking-[1.1px] uppercase text-[#b0a8b4]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Seats Filled</span>
              <span className="text-[14px] font-bold text-[#fe97b9]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>2 / 4 Spots</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#302936] overflow-hidden">
              <div className="h-full w-1/2 rounded-full"
                style={{ backgroundImage: "linear-gradient(to right, #fe97b9, #e582a4)" }} />
            </div>
          </div>

          {/* Action */}
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={onManageRequests}
            className="w-full py-3 rounded-full flex items-center justify-center gap-2"
            style={{ background: "rgba(254,151,185,0.1)", border: "1px solid rgba(254,151,185,0.3)" }}>
            <span className="text-[14px] font-bold text-[#fe97b9]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Manage Requests</span>
            <span className="material-symbols-outlined" style={{ fontSize: 14, color: "#fe97b9" }}>arrow_forward</span>
          </motion.button>
        </div>
      </div>

      {/* ── Card 2: Drafting — Neon Noir Marathon ── */}
      <div className="bg-[#1d1821] rounded-[48px] overflow-hidden p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Badge label="Drafting" variant="drafting" />
          <div className="flex items-center gap-2">
            <Badge label="Pending (1)" variant="pending" />
            <button className="w-7 h-7 rounded-full bg-[#29232f] flex items-center justify-center shrink-0">
              <Image src="/assets/ProfileStep4/pencil.svg" alt="Edit" width={10} height={10} className="object-contain" />
            </button>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="relative w-24 h-36 rounded-[32px] overflow-hidden shrink-0"
            style={{ boxShadow: "0 10px 15px -3px rgba(0,0,0,0.3)" }}>
            <img src={IMG_NEON_NOIR} alt="" className="absolute inset-0 w-[150%] h-full left-[-25%] object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
          </div>
          <div className="flex-1 min-w-0 flex flex-col gap-2">
            <h3 className="text-[20px] font-extrabold tracking-[-0.5px] text-[#faf0fd]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Neon Noir Marathon</h3>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: 13, color: "#b0a8b4" }}>calendar_today</span>
                <span className="text-[14px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Fri, 30 Oct • 11:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: 13, color: "#b0a8b4" }}>wifi</span>
                <span className="text-[14px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Netflix Watch Party</span>
              </div>
            </div>
            {/* Type chips */}
            <div className="flex gap-2 mt-1">
              <TypeChip iconSrc={`${MP}/duo.svg`}    iconW={13}     iconH={10}    label="Duo" />
              <TypeChip iconSrc={`${MP}/pc&mbl.svg`} iconW={11.667} iconH={9.333} label="Online" />
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold tracking-[1.1px] uppercase text-[#b0a8b4]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Seats Filled</span>
            <span className="text-[14px] font-bold text-[#b0a8b4]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>0 / 2 Spots</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#302936]" />
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          className="w-full py-3 rounded-full flex items-center justify-center gap-2 bg-[#231d28]">
          <span className="text-[14px] font-bold text-[#b0a8b4]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Complete Post</span>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: "#b0a8b4" }}>open_in_new</span>
        </motion.button>
      </div>

      {/* ── Card 3: Closed — Classic Sundays ── */}
      <div className="bg-[#1d1821] rounded-[48px] overflow-hidden p-5 flex flex-col gap-4 opacity-50">
        <div className="flex items-center justify-between">
          <Badge label="Closed" variant="closed" />
          <div className="flex items-center gap-2">
            <Badge label="Approved (2)" variant="approved" />
            <button className="w-7 h-7 rounded-full bg-[#29232f] flex items-center justify-center shrink-0">
              <Image src="/assets/ProfileStep4/pencil.svg" alt="Edit" width={10} height={10} className="object-contain" />
            </button>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="relative w-24 h-28 rounded-[32px] overflow-hidden shrink-0 grayscale">
            <img src={IMG_CLASSIC} alt="" className="absolute inset-0 w-[150%] h-full left-[-25%] object-cover" />
          </div>
          <div className="flex-1 min-w-0 flex flex-col gap-2">
            <h3 className="text-[20px] font-extrabold tracking-[-0.5px] text-[#b0a8b4]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Classic Sundays</h3>
            <p className="text-[14px] text-[#b0a8b4] italic"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>This screening session has ended.</p>
            <div className="flex gap-2 mt-1">
              <TypeChip iconSrc={`${MP}/group.svg`}    iconW={12.833} iconH={9.333} label="Group"      muted />
              <TypeChip iconSrc={`${MP}/moviereel.svg`} iconW={9.333}  iconH={10.5}  label="In-Theater" muted />
            </div>
          </div>
        </div>
        <button className="text-[14px] font-bold text-[#b0a8b4] text-center"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>View History</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Sent tab content
// ─────────────────────────────────────────────────────────────
function SentTab() {
  return (
    <div className="flex flex-col gap-6">

      {/* ── Card 1: Pending — Dune: Part Two ── */}
      <div className="relative">
        {/* Star sticker */}
        <div
          className="absolute right-[-16px] top-[-16px] z-10 w-[34px] h-[34px] rounded-[32px] bg-[#29232f] flex items-center justify-center"
          style={{ transform: "rotate(12deg)", boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}
        >
          <Image src="/assets/HomeSwipeFeed/star.svg" alt="" width={20} height={19} className="object-contain" />
        </div>

        <div className="bg-[#16121a] rounded-[48px] overflow-hidden p-4 flex flex-col gap-0">
          <div className="flex gap-4 items-start">
            {/* Poster + avatar */}
            <div className="relative shrink-0">
              <div className="w-24 h-36 rounded-[6px] overflow-hidden"
                style={{ boxShadow: "0 10px 15px -3px rgba(0,0,0,0.3)" }}>
                <img src={IMG_DUNE} alt="" className="w-[150%] h-full left-[-25%] relative object-cover" />
              </div>
              {/* Host avatar */}
              <div className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full overflow-hidden border-4 border-[#16121a]">
                <img src={AVT_SARAH} alt="" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0 flex flex-col gap-1 items-end">
              <div className="flex items-center gap-2">
                <Badge label="Pending" variant="pending" />
                <button className="w-7 h-7 rounded-full bg-[#29232f] flex items-center justify-center shrink-0">
                  <Image src="/assets/ProfileStep4/pencil.svg" alt="Edit" width={10} height={10} className="object-contain" />
                </button>
              </div>
              <div className="w-full">
                <h3 className="text-[18px] font-bold text-[#faf0fd] mt-1"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Dune: Part Two</h3>
                <p className="text-[12px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                  Host: <span className="text-[#d6beff] font-semibold">Sarah Jenkins</span>
                </p>
              </div>
              <div className="flex flex-col gap-1 w-full mt-1">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined" style={{ fontSize: 11, color: "rgba(250,240,253,0.8)" }}>calendar_today</span>
                  <span className="text-[11px] text-[rgba(250,240,253,0.8)]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Oct 12, 7:30 PM</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined" style={{ fontSize: 11, color: "rgba(250,240,253,0.8)" }}>location_on</span>
                  <span className="text-[11px] text-[rgba(250,240,253,0.8)]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Starlight IMAX</span>
                </div>
              </div>
              {/* Type chips */}
              <div className="flex gap-2 w-full mt-1">
                <TypeChip iconSrc={`${MP}/duo.svg`}     iconW={13}    iconH={10}    label="Duo" />
                <TypeChip iconSrc={`${MP}/moviereel.svg`} iconW={9.333} iconH={10.5} label="In-Theater" />
              </div>
              <button className="w-full mt-2 py-2 rounded-full bg-[#29232f] text-center text-[12px] font-bold text-[#b0a8b4]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Withdraw Request</button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Card 2: Approved — Inception (Revival) ── */}
      <div className="relative">
        {/* Ticket sticker */}
        <div
          className="absolute left-[-19px] top-[-19px] z-10 w-[34px] h-[34px] rounded-full bg-[#29232f] flex items-center justify-center"
          style={{ transform: "rotate(-12deg)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)" }}
        >
          <Image src="/assets/HomeSwipeFeed/ticket.svg" alt="" width={20} height={16} className="object-contain" />
        </div>

        <div className="bg-[#16121a] rounded-[48px] overflow-hidden p-4">
          <div className="flex gap-4 items-start">
            <div className="relative shrink-0">
              <div className="w-24 h-36 rounded-[6px] overflow-hidden"
                style={{ boxShadow: "0 10px 15px -3px rgba(0,0,0,0.3)" }}>
                <img src={IMG_INCEPTION} alt="" className="w-[150%] h-full left-[-25%] relative object-cover" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full overflow-hidden border-4 border-[#16121a]">
                <img src={AVT_DAVID} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col gap-1 items-end">
              <div className="flex items-center gap-2">
                <Badge label="✦ Approved" variant="approved" />
                <button className="w-7 h-7 rounded-full bg-[#29232f] flex items-center justify-center shrink-0">
                  <Image src="/assets/ProfileStep4/pencil.svg" alt="Edit" width={10} height={10} className="object-contain" />
                </button>
              </div>
              <div className="w-full">
                <h3 className="text-[18px] font-bold text-[#faf0fd] mt-1"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Inception (Revival)</h3>
                <p className="text-[12px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                  Host: <span className="text-[#d6beff] font-semibold">David Chen</span>
                </p>
              </div>
              <div className="flex flex-col gap-1 w-full mt-1">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined" style={{ fontSize: 11, color: "rgba(250,240,253,0.8)" }}>calendar_today</span>
                  <span className="text-[11px] text-[rgba(250,240,253,0.8)]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Oct 15, 9:00 PM</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined" style={{ fontSize: 11, color: "rgba(250,240,253,0.8)" }}>meeting_room</span>
                  <span className="text-[11px] text-[rgba(250,240,253,0.8)]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Lobby B Lounge</span>
                </div>
              </div>
              {/* Type chips */}
              <div className="flex gap-2 w-full mt-1">
                <TypeChip iconSrc={`${MP}/group.svg`}    iconW={12.833} iconH={9.333} label="Group" />
                <TypeChip iconSrc={`${MP}/moviereel.svg`} iconW={9.333}  iconH={10.5}  label="In-Theater" />
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                className="w-full mt-2 py-[10px] rounded-full text-center text-[12px] font-bold text-white"
                style={{
                  backgroundImage: "linear-gradient(170deg, #fe97b9 0%, #e582a4 100%)",
                  boxShadow: "0 4px 7.5px rgba(254,151,185,0.4)",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                }}>
                View Plan
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Card 3: Not Selected — Poor Things ── */}
      <div className="bg-[#16121a] rounded-[48px] overflow-hidden p-4 opacity-70">
        <div className="flex gap-4 items-start">
          <div className="relative shrink-0 grayscale">
            <div className="w-24 h-36 rounded-[6px] overflow-hidden"
              style={{ boxShadow: "0 10px 15px -3px rgba(0,0,0,0.3)" }}>
              <img src={IMG_POOR_THINGS} alt="" className="w-[150%] h-full left-[-25%] relative object-cover" />
            </div>
          </div>
          <div className="flex-1 min-w-0 flex flex-col gap-1 items-end">
            <div className="flex items-center gap-2">
              <Badge label="Not Selected" variant="not-selected" />
              <button className="w-7 h-7 rounded-full bg-[#29232f] flex items-center justify-center shrink-0 opacity-50">
                <Image src="/assets/ProfileStep4/pencil.svg" alt="Edit" width={10} height={10} className="object-contain" />
              </button>
            </div>
            <div className="w-full">
              <h3 className="text-[18px] font-bold text-[#b0a8b4] mt-1"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Poor Things</h3>
              <p className="text-[12px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                Host: <span className="font-semibold">Mia Taylor</span>
              </p>
            </div>
            <p className="text-[11px] italic text-[rgba(176,168,180,0.6)] w-full mt-1 leading-[15px]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              The host has finalized their buddy list for this screening.
            </p>
            {/* Type chips */}
            <div className="flex gap-2 w-full mt-1">
              <TypeChip iconSrc={`${MP}/duo.svg`}    iconW={13}     iconH={10}    label="Duo"    muted />
              <TypeChip iconSrc={`${MP}/pc&mbl.svg`} iconW={11.667} iconH={9.333} label="Online" muted />
            </div>
            <button
              className="w-full mt-2 py-[9px] rounded-full flex items-center justify-center gap-2"
              style={{ background: "#1d1821", border: "1px solid rgba(75,70,79,0.2)" }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 11, color: "#b0a8b4" }}>search</span>
              <span className="text-[12px] font-bold text-[#b0a8b4]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Browse Similar</span>
            </button>
          </div>
        </div>
      </div>

      {/* End of list */}
      <div className="flex flex-col items-center gap-4 pt-6 opacity-40">
        <span className="material-symbols-outlined" style={{ fontSize: 42, color: "#faf0fd" }}>movie_edit</span>
        <span className="text-[14px] font-bold tracking-[1.4px] uppercase text-[#faf0fd]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>End of List</span>
        <div className="w-1 h-12 rounded-full"
          style={{ backgroundImage: "linear-gradient(to bottom, #fe97b9, rgba(254,151,185,0))" }} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Main PlansPage
// ─────────────────────────────────────────────────────────────
interface PlansPageProps {
  onNavigateHome?: () => void;
  onManageRequests?: () => void;
  onNavigateProfile?: () => void;
  onCreatePost?: () => void;
}

export default function PlansPage({ onNavigateHome, onManageRequests, onNavigateProfile, onCreatePost }: PlansPageProps) {
  const [activeTab, setActiveTab] = useState<Tab>("incoming");

  return (
    <div className="relative w-full min-h-screen bg-[#110d15]">

      {/* ── Top App Bar — sticky ── */}
      <div
        className="sticky top-0 z-20 shrink-0 flex items-center justify-between px-6 py-4"
        style={{
          backdropFilter: "blur(12px)",
          background: "rgba(17,13,21,0.8)",
          boxShadow: "0 4px 30px 0 rgba(254,151,185,0.1)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="relative w-[22px] h-[22px]">
            <Image src="/assets/login/logostars.svg" alt="" fill className="object-contain" />
          </div>
          <span
            className="text-[24px] font-extrabold italic tracking-[-0.6px] bg-clip-text text-transparent"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              backgroundImage: "linear-gradient(169deg, #fe97b9 0%, #e582a4 100%)",
            }}
          >MoviePartner</span>
        </div>
        <div className="relative w-[30px] h-[30px]">
          <Image src="/assets/HomeSwipeFeed/bell.svg" alt="Notifications" fill className="object-contain" />
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div className="overflow-y-auto pb-[100px]">
        <div className="relative flex flex-col gap-8 px-6 py-[30px] max-w-[672px] mx-auto overflow-hidden">

          {/* Ambient blobs */}
          <div className="absolute right-[-43px] top-10 w-[168px] h-[168px] rounded-full pointer-events-none"
            style={{ background: "rgba(254,151,185,0.1)", filter: "blur(50px)" }} />
          <div className="absolute left-[-80px] bottom-40 w-[320px] h-[320px] rounded-full pointer-events-none"
            style={{ background: "rgba(214,190,255,0.1)", filter: "blur(60px)" }} />

          {/* Section header */}
          <div className="flex flex-col gap-2">
            <h1 className="text-[36px] font-extrabold tracking-[-0.9px] text-[#faf0fd]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Requests</h1>
            <p className="text-[16px] text-[#b0a8b4]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Manage your cinematic meetups</p>
          </div>

          {/* ── Segmented tab control ── */}
          <div
            className="flex items-center p-[6px] rounded-full w-full"
            style={{ background: "#231d28" }}
          >
            {(["incoming", "sent"] as Tab[]).map(tab => {
              const active = activeTab === tab;
              return (
                <motion.button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="flex-1 py-3 rounded-full text-[14px] font-bold text-center capitalize transition-colors"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    ...(active ? {
                      backgroundImage: "linear-gradient(165deg, #fe97b9 0%, #e582a4 100%)",
                      color: "white",
                      boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                    } : {
                      color: "#b0a8b4",
                    }),
                  }}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </motion.button>
              );
            })}
          </div>

          {/* ── Tab content ── */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: activeTab === "incoming" ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: activeTab === "incoming" ? 20 : -20 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              {activeTab === "incoming" ? <IncomingTab onManageRequests={onManageRequests} /> : <SentTab />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── FAB — only on incoming tab ── */}
      {activeTab === "incoming" && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          onClick={onCreatePost}
          className="fixed right-6 bottom-[90px] z-40 w-14 h-14 rounded-full flex items-center justify-center"
          style={{
            backgroundImage: "linear-gradient(135deg, #fe97b9, #e582a4)",
            boxShadow: "0 8px 20px rgba(254,151,185,0.4)",
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 24, color: "white" }}>add</span>
        </motion.button>
      )}

      <BottomNav onHome={onNavigateHome} onProfile={onNavigateProfile} />
    </div>
  );
}
