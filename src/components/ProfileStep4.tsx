"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";

const PS4 = "/assets/ProfileStep4";

interface ProfileStep4Props {
  onComplete: () => void;
  onBack?: () => void;
}

function DetailCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      className="relative bg-[#16121a] rounded-[32px] p-[21px] flex flex-col gap-2"
      style={{ border: "1px solid rgba(75,70,79,0.05)" }}
    >
      <span
        className="text-[10px] font-bold tracking-[-0.5px] uppercase text-[#fff9e4]"
        style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
      >
        {label}
      </span>
      {children}
      {/* Pencil edit icon — absolute top-right */}
      <div className="absolute right-[17.77px] top-[20.75px] w-[10.5px] h-[10.5px]">
        <Image src={`${PS4}/pencil.svg`} alt="Edit" fill className="object-contain" />
      </div>
    </div>
  );
}

export default function ProfileStep4({ onComplete, onBack }: ProfileStep4Props) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="relative w-full min-h-screen bg-[#110d15]">

      {/* ── Main scrollable content — pt-[72px] for bar, pb-[160px] for fixed CTA ── */}
      <div className="flex flex-col items-start px-6 pt-[72px] pb-[160px] w-full max-w-[672px] mx-auto gap-10">

        {/* Heading */}
        <div className="flex items-end justify-between w-full pt-[35px]">
          <h1
            className="text-[36px] font-extrabold text-[#faf0fd] leading-10"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Ready for the<br />Premiere?
          </h1>
          {/* celebrate icon — right of heading */}
          <div className="relative w-[26.938px] h-[25.625px] mb-1 shrink-0">
            <Image src={`${PS4}/celebrate.svg`} alt="" fill className="object-contain" />
          </div>
        </div>

        {/* Hero Summary Card */}
        <div className="relative w-full">

          {/* ── VIP PASSES sticker — top-right of card ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, rotate: -12 }}
            transition={{ delay: 0.3, duration: 0.5, ease: "backOut" }}
            className="absolute right-[-18.98px] top-[-34.71px] z-10"
          >
            <div
              className="flex items-center gap-1 px-[18px] py-[10px] rounded-[32px] bg-[#fff9e4]"
              style={{
                border: "2px solid #4b4600",
                boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
              }}
            >
              <div className="relative w-[11.667px] h-[9.333px] shrink-0">
                <Image src={`${PS4}/pass.svg`} alt="" fill className="object-contain" />
              </div>
              <span
                className="text-[12px] font-extrabold text-[#4b4600]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                PASSES
              </span>
            </div>
          </motion.div>

          {/* Card surface */}
          <div
            className="w-full rounded-[48px] overflow-hidden"
            style={{
              border: "1px solid rgba(75,70,79,0.1)",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
            }}
          >
            {/* ── Cinematic banner ── */}
            <div className="relative h-48 w-full overflow-hidden">
              {/* Dark gradient background */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(135deg, #2e1b36 0%, #110d15 50%, #1e1128 100%)" }}
              />
              {/* Subtle film grain texture */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(254,151,185,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 30%, rgba(214,190,255,0.12) 0%, transparent 50%)",
                }}
              />
              {/* Fade to card bg */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to bottom, transparent 40%, #1d1821 100%)" }}
              />
              {/* ── Sparkle — positioned at left-[41.5px] top-[43.5px] ── */}
              <div className="absolute left-[41px] top-[43px] w-[33px] h-[33px]">
                <Image src={`${PS4}/Sparkle.svg`} alt="" fill className="object-contain" />
              </div>
            </div>

            {/* ── Profile content ── */}
            <div className="bg-[#1d1821] flex flex-col items-center gap-8 px-8 pb-8 -mt-16">

              {/* Avatar + name */}
              <div className="relative flex flex-col items-center gap-6">
                <div
                  className="relative p-1 rounded-full"
                  style={{ backgroundImage: "linear-gradient(135deg, #fe97b9, #d6beff)" }}
                >
                  <div className="w-32 h-32 rounded-full bg-[#302936] border-4 border-[#1d1821] overflow-hidden flex items-center justify-center">
                    <span className="text-[48px]">🎬</span>
                  </div>
                  {/* Pencil edit button on avatar */}
                  <div className="absolute bottom-[4px] right-[4px] w-9 h-9 rounded-full bg-[#302936] flex items-center justify-center"
                    style={{ boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}>
                    <div className="relative w-[10.5px] h-[10.5px]">
                      <Image src={`${PS4}/pencil.svg`} alt="Edit" fill className="object-contain" />
                    </div>
                  </div>
                </div>
                <div className="text-center pb-2">
                  <h2
                    className="text-[30px] font-bold text-[#faf0fd] leading-9"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Alex Rivera
                  </h2>
                  <p
                    className="text-[16px] text-[#d6beff]"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                  >
                    @alex_cinematic
                  </p>
                </div>
              </div>

              {/* Detail cards */}
              <div className="flex flex-col gap-4 w-full">
                <DetailCard label="Favorite Genres">
                  <div className="flex gap-2 flex-wrap">
                    {["Sci-Fi", "Noir", "A24"].map(g => (
                      <span
                        key={g}
                        className="px-3 py-1 rounded-full bg-[#29232f] text-[12px] text-[#faf0fd]"
                        style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </DetailCard>

                <DetailCard label="Cine-Style">
                  <p
                    className="text-[14px] text-[#faf0fd] leading-5"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                  >
                    Midnight Screening Enthusiast
                  </p>
                </DetailCard>

                <DetailCard label="About Me">
                  <p
                    className="text-[14px] italic text-[#b0a8b4] leading-[22.75px]"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                  >
                    &ldquo;Looking for fellow enthusiasts who appreciate a 35mm film grain and don&apos;t talk during the trailers.&rdquo;
                  </p>
                </DetailCard>
              </div>
            </div>
          </div>
        </div>

        {/* Agreement */}
        <div className="bg-[#231d28] rounded-[32px] p-6 flex gap-4 items-start w-full">
          <button
            onClick={() => setAgreed(v => !v)}
            className="w-6 h-6 rounded-[6px] mt-0.5 shrink-0 flex items-center justify-center transition-all"
            style={{
              border: "2px solid #fe97b9",
              background: agreed ? "#fe97b9" : "transparent",
            }}
          >
            {agreed && <span className="text-white text-sm font-bold leading-none">✓</span>}
          </button>
          <p
            className="text-[14px] text-[#b0a8b4] leading-[22.75px]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            I agree to follow the{" "}
            <span className="font-bold text-[#fe97b9]">MoviePartner Community Code</span>
            . I promise to keep the vibes cinematic, respect spoilers, and be an awesome movie buddy.
          </p>
        </div>
      </div>

      {/* ── Fixed bottom CTA ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 flex flex-col gap-4 items-center px-6 pb-8 pt-6"
        style={{ background: "linear-gradient(to bottom, rgba(17,13,21,0) 0%, #110d15 35%)" }}
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={agreed ? onComplete : undefined}
          className="w-full max-w-[342px] py-6 rounded-[48px] flex items-center justify-center gap-3 relative overflow-hidden transition-opacity"
          style={{
            backgroundImage: "linear-gradient(to right, #fe97b9, #e582a4)",
            boxShadow: "0 0 30px rgba(254,151,185,0.3)",
            opacity: agreed ? 1 : 0.55,
          }}
        >
          <div
            className="absolute inset-0 rounded-[48px] pointer-events-none"
            style={{ border: "4px solid rgba(255,255,255,0.1)" }}
          />
          <span
            className="text-[20px] font-extrabold text-white tracking-[-0.5px]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Complete Profile
          </span>
          <div className="relative w-[20px] h-[20px] shrink-0">
            <Image src={`${PS4}/rocket.svg`} alt="" fill className="object-contain" />
          </div>
        </motion.button>
        <button
          onClick={onBack}
          className="text-[16px] font-bold text-[#b0a8b4] text-center hover:text-[#faf0fd] transition-colors"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
        >
          Wait, I need to change something
        </button>
      </div>
    </div>
  );
}
