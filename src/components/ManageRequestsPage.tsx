"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

// Figma avatars (expire ~7 days)
const AVT_MAYA  = "https://www.figma.com/api/mcp/asset/de970387-d461-4d45-a7b8-625dcdc75427.png";
const AVT_LEO   = "https://www.figma.com/api/mcp/asset/731a69fc-05f9-49a2-b288-8e7dc3501870.png";
const AVT_SARA  = "https://www.figma.com/api/mcp/asset/008f46ca-87d0-4de5-9d39-5aea845b130b.png";

type Status = "pending" | "approved" | "rejected";

interface Applicant {
  id: number;
  name: string;
  bio: string;
  university: string;
  avatar: string;
  status: Status;
  hasGradBadge: boolean;
}

const INITIAL_APPLICANTS: Applicant[] = [
  {
    id: 1,
    name: "Maya Sterling",
    bio: "Aspiring director. I've seen Dune 4 times already but need a squad…",
    university: "Metropolis University",
    avatar: AVT_MAYA,
    status: "pending",
    hasGradBadge: true,
  },
  {
    id: 2,
    name: "Leo Chen",
    bio: "Huge Hans Zimmer fan. Here for the score, staying for the spice!",
    university: "Cyber Arts Institute",
    avatar: AVT_LEO,
    status: "approved",
    hasGradBadge: true,
  },
  {
    id: 3,
    name: "Sara Varma",
    bio: "First time watching Dune. Looking for a group that can explain the…",
    university: "Heritage College",
    avatar: AVT_SARA,
    status: "pending",
    hasGradBadge: false,
  },
];

const TOTAL_SEATS = 4;

type FilterTab = "pending" | "approved" | "rejected" | "closed";

interface ManageRequestsPageProps {
  onBack: () => void;
}

export default function ManageRequestsPage({ onBack }: ManageRequestsPageProps) {
  const [applicants, setApplicants] = useState(INITIAL_APPLICANTS);
  const [activeFilter, setActiveFilter] = useState<FilterTab>("pending");

  const counts = {
    pending:  applicants.filter(a => a.status === "pending").length,
    approved: applicants.filter(a => a.status === "approved").length,
    rejected: applicants.filter(a => a.status === "rejected").length,
    closed:   0,
  };

  const filledSeats = counts.approved;
  const fillPercent = Math.round((filledSeats / TOTAL_SEATS) * 100);

  const setStatus = (id: number, status: Status) =>
    setApplicants(prev => prev.map(a => a.id === id ? { ...a, status } : a));

  const filtered = applicants.filter(a => {
    if (activeFilter === "closed") return false;
    return a.status === activeFilter;
  });

  const FILTER_TABS: { key: FilterTab; label: string }[] = [
    { key: "pending",  label: `Pending (${counts.pending})`  },
    { key: "approved", label: `Approve (${counts.approved})` },
    { key: "rejected", label: `Rejected(${counts.rejected})` },
    { key: "closed",   label: `Closed (${counts.closed})`   },
  ];

  return (
    <div className="relative w-full min-h-screen bg-[#110d15]">

      {/* ── Sticky header ── */}
      <div
        className="sticky top-0 z-20 flex items-center justify-between px-6 py-4"
        style={{ backgroundImage: "linear-gradient(180deg, #110d15 0%, rgba(17,13,21,0) 100%)" }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[#231d28]"
          >
            <Image src="/assets/signin/backarrow.svg" alt="Back" width={16} height={16} className="object-contain" />
          </button>
          <h1
            className="text-[20px] font-bold tracking-[-0.5px] text-[#faf0fd]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Manage Requests
          </h1>
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div className="flex flex-col gap-0 px-4 pb-12 -mt-4">

        {/* ── Summary card ── */}
        <div className="relative mb-4">
          {/* ACTIVE sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4, ease: "backOut" }}
            className="absolute right-[-18.6px] top-[-34px] z-10"
            style={{ transform: "rotate(12deg)" }}
          >
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-[48px] bg-[#f7ee96]"
              style={{ boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}
            >
              <Image src="/assets/HomeSwipeFeed/star.svg" alt="" width={11} height={11} className="object-contain" />
              <span
                className="text-[14px] font-bold text-[#5e5810]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >ACTIVE</span>
            </div>
          </motion.div>

          {/* Decorative movie_filter symbol */}
          <div className="absolute left-[-11px] bottom-6 pointer-events-none">
            <span
              className="material-symbols-outlined opacity-40"
              style={{ fontSize: 48, color: "#fe97b9", transform: "rotate(-6deg)", display: "block" }}
            >
              movie_filter
            </span>
          </div>

          <div
            className="relative overflow-hidden rounded-[48px] px-[25px] py-8 flex flex-col gap-6 bg-[#231d28]"
            style={{ boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)" }}
          >
            {/* Pink glow */}
            <div
              className="absolute right-[-96px] top-[-96px] w-48 h-48 rounded-full pointer-events-none"
              style={{ background: "rgba(254,151,185,0.1)", filter: "blur(30px)" }}
            />

            {/* Title row */}
            <div className="flex items-start justify-between">
              <div>
                <p
                  className="text-[10px] font-bold tracking-[1px] uppercase text-[#d6beff] mb-1"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >Current Screening</p>
                <h2
                  className="text-[27px] font-extrabold text-[#faf0fd]"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >Interstellar Night</h2>
              </div>
              <div className="text-right shrink-0">
                <p
                  className="text-[20px] font-bold text-[#fff9e4] leading-7"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >{filledSeats}/{TOTAL_SEATS}</p>
                <p
                  className="text-[10px] font-bold uppercase text-[#b0a8b4]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >Seats Filled</p>
              </div>
            </div>

            {/* Meta grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined" style={{ fontSize: 20, color: "#faf0fd" }}>calendar_today</span>
                <span className="text-[14px] text-[#faf0fd]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Oct 24, 2023</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined" style={{ fontSize: 20, color: "#faf0fd" }}>schedule</span>
                <span className="text-[14px] text-[#faf0fd]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>8:30 PM</span>
              </div>
              <div className="flex items-center gap-3 col-span-2">
                <span className="material-symbols-outlined" style={{ fontSize: 20, color: "#faf0fd" }}>location_on</span>
                <span className="text-[14px] text-[#faf0fd]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Starlight Galaxy IMAX</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="flex flex-col gap-2">
              <div className="h-3 w-full rounded-full bg-[#29232f] overflow-hidden">
                <motion.div
                  className="h-full rounded-full flex items-center justify-end pr-1"
                  animate={{ width: `${fillPercent}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ backgroundImage: "linear-gradient(to right, #fe97b9, #d6beff)", minWidth: fillPercent > 0 ? "24px" : "0px" }}
                >
                  {fillPercent > 0 && (
                    <span className="material-symbols-outlined" style={{ fontSize: 10, color: "white", fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  )}
                </motion.div>
              </div>
              <p
                className="text-[10px] text-[#b0a8b4] text-center"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                {TOTAL_SEATS - filledSeats > 0
                  ? `${TOTAL_SEATS - filledSeats} more MoviePartner${TOTAL_SEATS - filledSeats > 1 ? "s" : ""} needed for a full squad!`
                  : "Squad is full! 🎉"}
              </p>
            </div>
          </div>
        </div>

        {/* ── Filter tabs ── */}
        <div
          className="flex items-center p-2 rounded-full mb-6 overflow-x-auto gap-0"
          style={{ background: "#1d1821", scrollbarWidth: "none" }}
        >
          {FILTER_TABS.map(tab => {
            const active = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className="flex-1 min-w-[80px] py-3 px-1 rounded-full text-[12px] font-bold text-center transition-all duration-200 whitespace-nowrap"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  ...(active ? {
                    background: "#302936",
                    color: "#fe97b9",
                    boxShadow: "0 1px 1px rgba(0,0,0,0.05)",
                  } : {
                    color: "#b0a8b4",
                  }),
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ── Applicants list ── */}
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {activeFilter === "closed" ? (
              <motion.div
                key="empty-closed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-3 py-16 text-center"
              >
                <span className="material-symbols-outlined opacity-30" style={{ fontSize: 48, color: "#d6beff" }}>lock</span>
                <p className="text-[14px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                  No closed requests yet.
                </p>
              </motion.div>
            ) : filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-3 py-16 text-center"
              >
                <span className="material-symbols-outlined opacity-30" style={{ fontSize: 48, color: "#d6beff" }}>inbox</span>
                <p className="text-[14px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                  No {activeFilter} requests.
                </p>
              </motion.div>
            ) : (
              filtered.map(applicant => (
                <motion.div
                  key={applicant.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                >
                  <ApplicantCard
                    applicant={applicant}
                    onApprove={() => setStatus(applicant.id, "approved")}
                    onReject={() => setStatus(applicant.id, "rejected")}
                  />
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Applicant card
// ─────────────────────────────────────────────────────────────
function ApplicantCard({
  applicant,
  onApprove,
  onReject,
}: {
  applicant: Applicant;
  onApprove: () => void;
  onReject: () => void;
}) {
  const isApproved = applicant.status === "approved";

  return (
    <div
      className="flex flex-col gap-4 p-5 rounded-[32px] overflow-hidden"
      style={{
        background: isApproved ? "#1d1821" : "#16121a",
        ...(isApproved ? { borderLeft: "4px solid #fe97b9" } : {}),
      }}
    >
      {/* Applicant info row */}
      <div className="flex gap-4 items-center">
        {/* Avatar */}
        <div className="relative shrink-0 w-16 h-16">
          <div
            className="w-16 h-16 rounded-full overflow-hidden"
            style={{ boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
          >
            <img src={applicant.avatar} alt={applicant.name} className="w-full h-full object-cover" />
          </div>
          {/* Graduation badge */}
          {applicant.hasGradBadge && (
            <div
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#fff9e4] flex items-center justify-center"
              style={{ border: `2px solid ${isApproved ? "#1d1821" : "#16121a"}` }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 11, color: "#5e5810", fontVariationSettings: "'FILL' 1" }}>
                school
              </span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <h3
            className="text-[18px] font-bold text-[#faf0fd] leading-7"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {applicant.name}
          </h3>
          <p
            className="text-[14px] text-[#b0a8b4] leading-5"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            {applicant.bio}
          </p>
          {/* University tag */}
          <div
            className="inline-flex self-start mt-1 px-2 py-[2px] rounded-[16px]"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <span
              className="text-[10px] font-bold uppercase text-[#e9df8a]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              {applicant.university}
            </span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      {isApproved ? (
        <div className="bg-[#29232f] rounded-full py-2 flex items-center justify-center">
          <span
            className="text-[12px] font-bold text-[#b0a8b4]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Buddy Added
          </span>
        </div>
      ) : (
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onApprove}
            className="flex-1 py-3 rounded-full text-[14px] font-bold text-white text-center"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              backgroundImage: "linear-gradient(164deg, #fe97b9 0%, #e582a4 100%)",
              boxShadow: "0 10px 15px -3px rgba(254,151,185,0.2)",
            }}
          >
            Approve
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onReject}
            className="flex-1 py-3 rounded-full text-[14px] font-bold text-[#b0a8b4] text-center bg-[#302936]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Reject
          </motion.button>
        </div>
      )}
    </div>
  );
}
