"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

const PS3 = "/assets/ProfileStep3";

const LOOKING_FOR = [
  { id: "theater", label: "Theater Buddy",   icon: `${PS3}/moviewicon.svg` },
  { id: "film",    label: "Film Discussion", icon: `${PS3}/discussion.svg` },
  { id: "indie",   label: "Indie Screenings",icon: `${PS3}/favsopt.svg`   },
  { id: "festival",label: "Festival Crew",   icon: `${PS3}/ticket.svg`    },
];

const VIBES = ["Chill", "Serious Fan", "Critically Acclaimed", "Popcorn Lover", "Oscar Tracker"];

interface ProfileStep3Props {
  onNext: () => void;
  onSkip?: () => void;
}

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className="relative w-12 h-6 rounded-full shrink-0 transition-colors duration-200"
      style={{ background: on ? "#fe97b9" : "#29232f" }}
    >
      <div
        className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200"
        style={{
          left: on ? "calc(100% - 20px)" : "4px",
          boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
        }}
      />
    </button>
  );
}

export default function ProfileStep3({ onNext, onSkip }: ProfileStep3Props) {
  const [bio, setBio] = useState("");
  const [isStudent, setIsStudent] = useState(true);
  const [studentEmail, setStudentEmail] = useState("");
  const [uniField, setUniField] = useState(true);
  const [selectedLooking, setSelectedLooking] = useState(new Set(["film"]));
  const [selectedVibe, setSelectedVibe] = useState("Critically Acclaimed");
  const [snack, setSnack] = useState("");

  const toggleLooking = (id: string) => {
    setSelectedLooking(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="relative w-full min-h-screen bg-[#110d15]">

      {/* ── Decorative: star/wand — top-right, below header ── */}
      <div
        className="absolute right-0 top-[72px] w-[120px] h-[120px] pointer-events-none opacity-20"
        style={{ transform: "rotate(12deg)", filter: "drop-shadow(0 0 5px rgba(254,151,185,0.3))" }}
      >
        <Image src={`${PS3}/wand.svg`} alt="" fill className="object-contain" />
      </div>

      {/* ── Decorative: heart — bottom-left ── */}
      <div
        className="absolute left-0 bottom-[71px] w-[96px] h-[96px] pointer-events-none opacity-15"
        style={{ transform: "rotate(-12deg)", filter: "drop-shadow(0 0 5px rgba(214,190,255,0.3))" }}
      >
        <Image src={`${PS3}/ticket.svg`} alt="" fill className="object-contain" />
      </div>

      {/* ── Main content ── */}
      <div className="relative flex flex-col items-start px-6 pt-[72px] pb-20 w-full max-w-[672px] mx-auto gap-10">

        {/* Heading */}
        <h1
          className="text-[36px] font-bold tracking-[-0.75px] text-[#faf0fd] leading-9 pt-[22px]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Social &amp; Identity
        </h1>

        {/* Form */}
        <div className="flex flex-col gap-8 w-full">

          {/* Cinematic Bio */}
          <div className="relative">
            <div
              className="bg-[#1d1821] rounded-[48px] p-6 flex flex-col gap-4"
              style={{ boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)" }}
            >
              <label
                className="text-[14px] font-bold tracking-[-0.7px] uppercase text-[#d0b9f9]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                Cinematic Bio
              </label>
              <textarea
                value={bio}
                onChange={e => setBio(e.target.value)}
                placeholder="Tell us about your movie tastes or what makes you a great MoviePartner..."
                rows={4}
                className="w-full bg-[#231d28] rounded-[32px] p-4 text-[16px] text-[#faf0fd] placeholder:text-[rgba(176,168,180,0.5)] outline-none resize-none leading-6"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              />
            </div>
            {/* "About Me" badge — top-right of card */}
            <div className="absolute right-[-9px] top-[-21px]" style={{ transform: "rotate(6deg)" }}>
              <div
                className="px-2 py-1 rounded-[32px] bg-[#fe97b9]"
                style={{ boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}
              >
                <span
                  className="text-[12px] font-bold tracking-[1.2px] uppercase text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  About Me
                </span>
              </div>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-4">
            {/* Student toggle */}
            <div className="bg-[#16121a] rounded-[32px] p-6 flex items-center justify-between h-[88px]">
              <div>
                <p className="text-[16px] font-bold text-[#faf0fd]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Student</p>
                <p className="text-[12px] text-[#b0a8b4]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Unlock student screenings</p>
              </div>
              <Toggle on={isStudent} onChange={setIsStudent} />
            </div>

            {/* Student email — animated slide-in */}
            <AnimatePresence initial={false}>
              {isStudent && (
                <motion.div
                  key="student-email"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden flex flex-col gap-2"
                >
                  <label
                    className="text-[11px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] pl-1"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                  >
                    Student Email
                  </label>
                  <div
                    className="flex items-center gap-4 px-6 py-4 rounded-[48px]"
                    style={{ backdropFilter: "blur(10px)", background: "rgba(41,35,47,0.4)" }}
                  >
                    <div className="relative w-5 h-4 shrink-0">
                      <Image src="/assets/ProfileStep1/email.svg" alt="" fill className="object-contain" />
                    </div>
                    <input
                      type="email"
                      value={studentEmail}
                      onChange={e => setStudentEmail(e.target.value)}
                      placeholder="Your student email..."
                      className="flex-1 bg-transparent text-[16px] text-[#faf0fd] placeholder:text-[rgba(176,168,180,0.5)] outline-none min-w-0"
                      style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Uni Field toggle */}
            <div className="bg-[#16121a] rounded-[32px] p-6 flex items-center justify-between h-[88px]">
              <div>
                <p className="text-[16px] font-bold text-[#faf0fd]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Uni Field</p>
                <p className="text-[12px] text-[#b0a8b4]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Show major on profile</p>
              </div>
              <Toggle on={uniField} onChange={setUniField} />
            </div>
          </div>

          {/* Looking for */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="relative w-[18px] h-[18px] shrink-0">
                <Image src={`${PS3}/search.svg`} alt="" fill className="object-contain" />
              </div>
              <h2
                className="text-[18px] font-bold text-[#e9df8a]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Looking for...
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {LOOKING_FOR.map(item => {
                const active = selectedLooking.has(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleLooking(item.id)}
                    className="w-full flex items-center gap-3 px-4 py-[17px] rounded-[32px] transition-all duration-200 text-left"
                    style={{
                      ...(active ? {
                        background: "#e582a4",
                        boxShadow: "0 0 10px rgba(254,151,185,0.2)",
                      } : {
                        background: "#1d1821",
                        border: "1px solid rgba(75,70,79,0.1)",
                      }),
                    }}
                  >
                    <div className="relative w-5 h-5 shrink-0">
                      <Image src={item.icon} alt="" fill className="object-contain" />
                    </div>
                    <span
                      className="text-[13px] leading-tight"
                      style={{
                        fontFamily: "'Be Vietnam Pro', sans-serif",
                        color: active ? "#4a0325" : "#faf0fd",
                        fontWeight: active ? 700 : 400,
                      }}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vibe chips */}
          <div className="flex flex-col gap-4">
            <h2
              className="text-[18px] font-bold text-[#d6beff]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Choose Your Vibe
            </h2>
            <div className="flex flex-wrap gap-2">
              {VIBES.map(vibe => {
                const active = selectedVibe === vibe;
                return (
                  <button
                    key={vibe}
                    onClick={() => setSelectedVibe(vibe)}
                    className="px-[21px] py-[9px] rounded-full text-[14px] transition-all duration-200"
                    style={{
                      fontFamily: "'Be Vietnam Pro', sans-serif",
                      ...(active ? {
                        background: "rgba(254,151,185,0.2)",
                        border: "1px solid rgba(254,151,185,0.3)",
                        color: "#fe97b9",
                        fontWeight: 700,
                        boxShadow: "0 0 15px rgba(254,151,185,0.1)",
                      } : vibe === "Chill" ? {
                        background: "rgba(80,61,115,0.3)",
                        border: "1px solid rgba(214,190,255,0.2)",
                        color: "#d6beff",
                      } : {
                        background: "#29232f",
                        color: "#b0a8b4",
                        border: "1px solid transparent",
                      }),
                    }}
                  >
                    {vibe}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Golden Ticket Snack */}
          <div
            className="bg-[#231d28] rounded-[48px] pt-6 pb-7 px-6 flex flex-col gap-4"
            style={{ borderBottom: "4px solid #e582a4" }}
          >
            <div className="flex items-center gap-4">
              <div
                className="flex items-center justify-center w-12 h-12 rounded-full bg-[#f7ee96] shrink-0"
                style={{ filter: "drop-shadow(0 0 5px rgba(254,151,185,0.3))" }}
              >
                <div className="relative w-[22px] h-[22px]">
                  <Image src={`${PS3}/food.svg`} alt="" fill className="object-contain" />
                </div>
              </div>
              <div>
                <p className="text-[16px] font-bold text-[#faf0fd]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>The Golden Ticket Snack</p>
                <p className="text-[12px] text-[#b0a8b4]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                  What keeps you fueled during a 3-hour epic?
                </p>
              </div>
            </div>
            <div className="relative">
              <input
                type="text"
                value={snack}
                onChange={e => setSnack(e.target.value)}
                placeholder="Gourmet Truffle Popcorn..."
                className="w-full bg-black rounded-full px-6 py-[15px] pr-12 text-[16px] text-[#faf0fd] placeholder:text-[rgba(176,168,180,0.4)] outline-none"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              />
              {/* Wand icon — right side inside input */}
              <div className="absolute right-[17px] top-1/2 -translate-y-1/2 w-[17.5px] h-[18.5px] pointer-events-none">
                <Image src={`${PS3}/wand.svg`} alt="" fill className="object-contain" />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-6 items-center pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onNext}
              className="w-full py-5 rounded-[48px] flex items-center justify-center gap-3"
              style={{
                backgroundImage: "linear-gradient(169deg, #fe97b9, #e582a4)",
                boxShadow: "0 10px 15px rgba(254,151,185,0.4)",
              }}
            >
              <span
                className="text-[18px] font-extrabold text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Continue to Final Step
              </span>
              <div className="relative w-[19px] h-4 shrink-0">
                <Image src={`${PS3}/arrow.svg`} alt="" fill className="object-contain" />
              </div>
            </motion.button>
            <button
              onClick={onSkip}
              className="text-[16px] font-bold text-[#b0a8b4] hover:text-[#faf0fd] transition-colors"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              Maybe later, I&apos;m just browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
