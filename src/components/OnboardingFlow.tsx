"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

const OB1 = "/assets/onboarding/Onboarding1";
const OB2 = "/assets/onboarding/Onboarding2";
const OB3 = "/assets/onboarding/Onboarding3";

// ─────────────────────────────────────────────────────────────
// Progress Bar — rendered ONCE outside AnimatePresence
// ─────────────────────────────────────────────────────────────
const STEP_FILLS = [33, 52, 100];
const STEP_STAR_SRCS = [
  `${OB1}/progressstar.svg`,
  `${OB2}/progressstar.svg`,
  `${OB3}/progressstar.svg`,
];

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="relative w-full max-w-[320px]">
      <div className="flex items-center justify-between mb-4">
        <span
          className="text-[14px] font-bold tracking-[1.4px] uppercase text-[#fff9e4]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Step 0{step + 1}
        </span>
        <span
          className="text-[14px] text-[#b0a8b4]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {step + 1} / 3
        </span>
      </div>

      {/* Track */}
      <div className="relative h-2 w-full rounded-full bg-[#29232f] overflow-clip">
        <motion.div
          className="absolute inset-y-0 left-0 h-full rounded-full"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fe97b9, #e582a4, #d6beff)",
          }}
          animate={{ width: `${STEP_FILLS[step]}%` }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
      </div>

      {/* Star marker at end of fill */}
      <motion.div
        className="absolute w-[13px] h-[13px] -translate-x-1/2"
        style={{ top: 33 }}
        animate={{ left: `${STEP_FILLS[step]}%` }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <Image src={STEP_STAR_SRCS[step]} alt="" fill className="object-contain" />
      </motion.div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Floating Heart (real SVG asset)
// ─────────────────────────────────────────────────────────────
function FloatingHeart({
  src,
  left = -20,
  top = -36,
}: {
  src: string;
  left?: number;
  top?: number;
}) {
  return (
    <div
      className="absolute z-10 pointer-events-none"
      style={{
        left,
        top,
        transform: "rotate(-15deg)",
        filter: "drop-shadow(0 10px 7.5px rgba(254,151,185,0.3))",
      }}
    >
      <div className="relative w-[40px] h-[40px]">
        <Image src={src} alt="" fill className="object-contain" />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 1 body — "Swipe through movie plans"
// ─────────────────────────────────────────────────────────────
function Screen1({ onNext, onSkip }: { onNext: () => void; onSkip: () => void }) {
  return (
    <div className="relative flex flex-col items-center w-full">
      {/* Decorative corner */}
      <div className="absolute bottom-[25px] left-[-20px] w-[144px] h-[144px] opacity-40 pointer-events-none"
        style={{ transform: "rotate(45deg)" }}>
        <Image src={`${OB1}/DecorativeCornerElements.svg`} alt="" fill className="object-contain" />
      </div>

      <div className="relative flex flex-col items-center w-full max-w-[390px] px-[22px] pb-12">
        {/* Heading */}
        <div className="relative w-full mb-4">
          <FloatingHeart src={`${OB1}/Heart.svg`} left={-20} top={8} />
          <div className="flex flex-col items-center">
            <h2
              className="text-[44px] font-extrabold leading-[56px] tracking-[-2px] text-[#faf0fd] text-center"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", textShadow: "0 0 20px rgba(254,151,185,0.5)" }}
            >
              Swipe through
            </h2>
            <h2
              className="text-[44px] font-extrabold italic leading-[56px] tracking-[-2px] text-center bg-clip-text text-transparent"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", backgroundImage: "linear-gradient(to right, #fe97b9, #d6beff, #fff9e4)" }}
            >
              movie plans
            </h2>
          </div>
        </div>

        {/* Hero illustration */}
        <div className="relative w-full aspect-square mb-6 shrink-0">
          {/* Girl card */}
          <div
            className="absolute inset-0 rounded-[40px] overflow-hidden"
            style={{ boxShadow: "0 30px 60px -15px rgba(0,0,0,0.7)" }}
          >
            <Image src={`${OB1}/Girl.png`} alt="Cinema character" fill className="object-cover" />
          </div>

          {/* VIP PASS sticker card (bottom-right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            transition={{ delay: 0.3, duration: 0.5, ease: "backOut" }}
            className="absolute bottom-[-22px] right-[-24px] z-10 w-[155px] rounded-[24px] p-[13px] flex flex-col gap-[10px] overflow-hidden"
            style={{
              backdropFilter: "blur(12px)",
              background: "rgba(48,41,54,0.88)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 20px 40px -8px rgba(0,0,0,0.45)",
            }}
          >
            <div className="absolute top-[-12px] right-[-12px] w-10 h-10 rounded-full"
              style={{ background: "rgba(255,249,228,0.2)", filter: "blur(10px)" }} />
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-[1.2px] uppercase text-[#fe97b9] leading-4"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>VIP Pass</p>
                <p className="text-[15px] font-semibold text-[#faf0fd] leading-6 whitespace-nowrap"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Midnight Gala</p>
              </div>
              <div className="relative w-4 h-3.5 shrink-0 mt-0.5">
                <Image src={`${OB1}/token.svg`} alt="" fill className="object-contain" />
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#d6beff] shrink-0" />
              <div className="flex-1 h-[3px] rounded-full bg-[#29232f] overflow-hidden">
                <div className="w-2/3 h-full rounded-full bg-[#fe97b9]" />
              </div>
            </div>
          </motion.div>

          {/* Stars floating sticker (right-center) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, rotate: 20 }}
            transition={{ delay: 0.4, duration: 0.5, ease: "backOut" }}
            className="absolute top-[84px] right-[-26px] z-10 w-[46px] h-[46px] flex items-center justify-center rounded-full"
            style={{
              background: "#231d28",
              border: "1px solid rgba(255,255,255,0.08)",
              filter: "drop-shadow(0 8px 6px rgba(254,151,185,0.3))",
            }}
          >
            <div className="relative w-[24px] h-[24px]">
              <Image src={`${OB1}/stars.svg`} alt="" fill className="object-contain" />
            </div>
          </motion.div>

          {/* Ticket floating sticker (left-center) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, duration: 0.5, ease: "backOut" }}
            className="absolute left-[-30px] top-[48%] w-[58px] h-[58px] flex items-center justify-center rounded-full z-10"
            style={{
              transform: "translateY(-50%) rotate(-10deg)",
              background: "#231d28",
              border: "1px solid rgba(255,255,255,0.08)",
              filter: "drop-shadow(0 8px 6px rgba(214,190,255,0.25))",
            }}
          >
            <div className="relative w-[22px] h-[18px]">
              <Image src={`${OB1}/ticket.svg`} alt="" fill className="object-contain" />
            </div>
          </motion.div>
        </div>

        {/* Body text */}
        <p className="text-[14px] leading-[22.75px] text-[#b0a8b4] text-center opacity-80 mb-5 px-5"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          Choose your vibe, pick your squad, and dive into a curated cinematic experience made just for you.
        </p>

        {/* Next button */}
        <div className="w-full max-w-[326px] mb-4">
          <motion.button
            onClick={onNext}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="relative w-full h-16 rounded-[48px] flex items-center justify-center gap-2 overflow-hidden"
            style={{ backgroundImage: "linear-gradient(169deg, #fe97b9 0%, #e582a4 100%)", boxShadow: "0 10px 30px 0 rgba(254,151,185,0.4)" }}
          >
            <div className="absolute inset-[2px] rounded-[22px] border border-[rgba(255,255,255,0.2)]" />
            <span className="text-[20px] font-extrabold text-white tracking-[0.5px]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Next</span>
            <div className="relative w-[19px] h-4">
              <Image src={`${OB1}/arrow.svg`} alt="" fill className="object-contain" />
            </div>
          </motion.button>
        </div>

        <button onClick={onSkip}
          className="text-[12px] font-semibold tracking-[2.4px] uppercase text-[#b0a8b4] hover:text-[#faf0fd] transition-colors"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          Skip intro
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 2 body — "Connect and get approved"
// ─────────────────────────────────────────────────────────────
function Screen2({ onNext, onSkip }: { onNext: () => void; onSkip: () => void }) {
  return (
    <div className="relative flex flex-col items-center w-full px-6 pb-12">
      <div className="relative flex flex-col items-center w-full max-w-[390px]">
        {/* Heading */}
        <div className="relative w-full mb-6 flex flex-col items-center">
          <FloatingHeart src={`${OB2}/Heart.svg`} left={-20} top={8} />
          <h2 className="text-[48px] font-extrabold leading-[39.6px] tracking-[-0.9px] text-[#faf0fd] text-center"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", textShadow: "0 0 15px rgba(254,151,185,0.5)" }}>
            Connect and
          </h2>
          <h2 className="text-[48px] font-extrabold leading-[39.6px] tracking-[-0.9px] text-[#d6beff] text-center mt-2"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            get approved
          </h2>
        </div>

        {/* Illustration */}
        <div className="relative w-full aspect-square max-w-[342px] mb-4 pt-4">
          <div className="absolute inset-0 rounded-full"
            style={{ background: "radial-gradient(ellipse at center, rgba(214,190,255,0.1) 0%, transparent 70%)", filter: "blur(32px)" }} />

          {/* Girl card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="absolute left-[3px] top-[31px] w-[192px] h-[256px] rounded-[32px] overflow-hidden"
            style={{ transform: "rotate(-6deg)", backdropFilter: "blur(12px)", background: "rgba(41,35,47,0.4)", border: "2px solid rgba(75,70,79,0.2)", boxShadow: "0 10px 15px 0 rgba(0,0,0,0.3)" }}
          >
            <Image src={`${OB2}/girl.png`} alt="Girl" fill className="object-cover mix-blend-lighten opacity-80" />
          </motion.div>

          {/* Boy card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="absolute bottom-[34px] right-[7px] w-[192px] h-[256px] rounded-[32px] overflow-hidden"
            style={{ transform: "rotate(4deg)", backdropFilter: "blur(12px)", background: "rgba(41,35,47,0.4)", border: "2px solid rgba(75,70,79,0.2)", boxShadow: "0 10px 15px 0 rgba(0,0,0,0.3)" }}
          >
            <Image src={`${OB2}/boy.png`} alt="Boy" fill className="object-cover mix-blend-lighten opacity-80" />
          </motion.div>

          {/* Video/camera sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1.25, rotate: -15 }}
            transition={{ delay: 0.4, duration: 0.5, ease: "backOut" }}
            className="absolute bottom-[70px] left-[-28px] w-16 h-16 rounded-full flex items-center justify-center z-10"
            style={{ background: "#302936", border: "1px solid rgba(214,190,255,0.2)", filter: "drop-shadow(0 10px 7.5px rgba(0,0,0,0.3))" }}
          >
            <div className="relative w-[30px] h-[24px]">
              <Image src={`${OB2}/video.svg`} alt="" fill className="object-contain" />
            </div>
          </motion.div>

          {/* Star */}
          <div className="absolute right-0 top-[51px] w-[30px] h-[30px]">
            <Image src={`${OB2}/Star.svg`} alt="" fill className="object-contain" />
          </div>

          {/* Request Sent badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5, ease: "backOut" }}
            className="absolute left-[77px] right-[77px] top-[263px] z-20 flex items-center gap-2 px-6 py-3 rounded-full"
            style={{ backgroundImage: "linear-gradient(166deg, #fe97b9 0%, #e582a4 100%)", filter: "drop-shadow(0 0 15px rgba(254,151,185,0.4))" }}
          >
            <div className="relative w-5 h-5 shrink-0">
              <Image src={`${OB2}/tick.svg`} alt="" fill className="object-contain" />
            </div>
            <span className="text-[14px] font-bold text-white leading-5"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Request Sent</span>
          </motion.div>
        </div>

        {/* Info card */}
        <div className="relative w-full max-w-[342px] mb-2">
          <motion.div
            initial={{ opacity: 0, rotate: 6, y: -10 }} animate={{ opacity: 1, rotate: 12, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="absolute -top-3 -right-4 z-10 px-4 py-2 rounded-[32px]"
            style={{ background: "#fff9e4", filter: "drop-shadow(0 10px 7.5px rgba(0,0,0,0.3))" }}
          >
            <span className="text-[12px] font-semibold uppercase text-[#676018]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>New Feature</span>
          </motion.div>
          <div className="w-full rounded-[48px] p-[33px]"
            style={{ backdropFilter: "blur(12px)", background: "rgba(41,35,47,0.4)", border: "1px solid rgba(75,70,79,0.1)" }}>
            <p className="text-[16px] leading-[26px] text-[#b0a8b4] text-center"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              MoviePartner is better with friends. Join a private viewing lounge or send a request to a buddy to start watching together!
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-4 w-full max-w-[342px] mt-4">
          <motion.button onClick={onNext} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="w-full py-5 rounded-[48px] flex items-center justify-center gap-3"
            style={{ backgroundImage: "linear-gradient(169deg, #fe97b9 0%, #e582a4 100%)", filter: "drop-shadow(0 10px 12.5px rgba(254,151,185,0.3))" }}>
            <span className="text-[18px] font-extrabold text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Send Requests</span>
            <div className="relative w-[19px] h-4">
              <Image src={`${OB2}/arrow.svg`} alt="" fill className="object-contain" />
            </div>
          </motion.button>
          <button onClick={onSkip}
            className="py-4 text-[16px] font-semibold text-[#b0a8b4] text-center hover:text-[#faf0fd] transition-colors"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 3 body — "Better Together!"
// ─────────────────────────────────────────────────────────────
function Screen3({ onComplete, onBack }: { onComplete: () => void; onBack: () => void }) {
  return (
    <div className="relative flex flex-col items-center w-full px-6 pb-12">
      <div className="relative flex flex-col items-center w-full">
        {/* Heading */}
        <div className="relative w-full max-w-[326px] mb-6 flex flex-col items-center h-[120px] justify-center">
          <FloatingHeart src={`${OB3}/Heart.svg`} left={44} top={8} />
          <h2 className="text-[48px] font-extrabold leading-[39.6px] tracking-[-0.9px] text-[#faf0fd] text-center"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", textShadow: "0 0 15px rgba(254,151,185,0.5)" }}>
            Better
          </h2>
          <h2 className="text-[48px] font-extrabold leading-[39.6px] tracking-[-0.9px] text-[#fe97b9] text-center mt-2"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Together!
          </h2>
        </div>

        {/* Hero illustration */}
        <div className="relative w-full max-w-[342px] aspect-square mb-6">
          <div className="absolute left-[41px] top-[45px] w-[18px] h-[18px] z-10">
            <Image src={`${OB3}/stars.svg`} alt="" fill className="object-contain" />
          </div>

          <div className="relative w-full h-full rounded-[48px] overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)]">
            <Image src={`${OB3}/Friends.png`} alt="Friends watching movie" fill className="object-cover mix-blend-lighten opacity-60" />
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(to top, #110d15 0%, rgba(17,13,21,0) 50%)" }} />
          </div>

          {/* Moon sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5, ease: "backOut" }}
            className="absolute -top-5 -right-2.5 z-10 p-[17px] rounded-full"
            style={{ backdropFilter: "blur(6px)", background: "rgba(247,238,150,0.2)", border: "1px solid rgba(255,249,228,0.2)", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
          >
            <div className="relative w-[27px] h-[27px]">
              <Image src={`${OB3}/moon.svg`} alt="" fill className="object-contain" />
            </div>
          </motion.div>

          {/* DUO PLAN badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -12 }} animate={{ opacity: 1, scale: 1, rotate: -12 }}
            transition={{ delay: 0.4, duration: 0.5, ease: "backOut" }}
            className="absolute bottom-[20%] -left-8 z-10 flex items-center gap-2 p-3 rounded-[32px]"
            style={{ backdropFilter: "blur(8px)", background: "rgba(229,130,164,0.3)", border: "1px solid rgba(254,151,185,0.3)", boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}
          >
            <div className="relative w-5 h-[18px] shrink-0">
              <Image src={`${OB3}/whiteheart.svg`} alt="" fill className="object-contain" />
            </div>
            <span className="text-[12px] font-bold text-white tracking-[-0.6px]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>DUO PLAN</span>
          </motion.div>

          {/* Cinema sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1, rotate: 15 }}
            transition={{ delay: 0.45, duration: 0.5, ease: "backOut" }}
            className="absolute left-[-22px] top-[40%] z-10 p-3 rounded-[6px]"
            style={{ backdropFilter: "blur(2px)", background: "rgba(48,41,54,0.8)", border: "1px solid rgba(75,70,79,0.3)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)" }}
          >
            <div className="relative w-[26px] h-[21px]">
              <Image src={`${OB3}/cinema.svg`} alt="" fill className="object-contain" />
            </div>
          </motion.div>
        </div>

        {/* Body text */}
        <div className="w-full max-w-[316px] mb-6">
          <p className="text-[18px] leading-[22px] text-[#b0a8b4] text-center"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Turn every movie night into a magical memory. Find your tribe, host watch parties, and never watch alone again.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-4 w-full max-w-[342px] px-4">
          <motion.button onClick={onComplete} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="relative w-full py-5 rounded-[48px] flex items-center justify-center gap-3 overflow-hidden"
            style={{ backgroundImage: "linear-gradient(168deg, #fe97b9 0%, #e582a4 100%)", boxShadow: "0 0 30px 0 rgba(254,151,185,0.4)" }}
          >
            <div className="absolute inset-0 border-t-4 border-[rgba(255,255,255,0.2)] rounded-[48px]" />
            <span className="text-[20px] font-extrabold text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Get Started</span>
            <div className="relative w-[19px] h-4">
              <Image src={`${OB3}/arrow.svg`} alt="" fill className="object-contain" />
            </div>
          </motion.button>
          <button onClick={onBack}
            className="py-4 text-[16px] font-bold text-[#d6beff] text-center hover:text-[#faf0fd] transition-colors"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            Back to preferences
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Slide variants (only for body content)
// ─────────────────────────────────────────────────────────────
const slideVariants = {
  enter: (dir: number) => ({ x: `${dir * 100}%`, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:  (dir: number) => ({ x: `${-dir * 100}%`, opacity: 0 }),
};

// ─────────────────────────────────────────────────────────────
// Main controller
// ─────────────────────────────────────────────────────────────
export default function OnboardingFlow({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const goNext = () => {
    if (step < 2) { setDirection(1); setStep((s) => s + 1); }
    else onComplete();
  };
  const goBack = () => { setDirection(-1); setStep((s) => s - 1); };

  const screens = [
    <Screen1 key="s1" onNext={goNext} onSkip={onComplete} />,
    <Screen2 key="s2" onNext={goNext} onSkip={onComplete} />,
    <Screen3 key="s3" onComplete={onComplete} onBack={goBack} />,
  ];

  return (
    <div className="relative w-full min-h-screen bg-[#110d15] flex flex-col overflow-hidden">

      {/* ── Full-screen ambient blobs — sit behind EVERYTHING (progress bar + content) ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute top-[-84px] left-[-39px] w-[220px] h-[450px] rounded-full"
          style={{ background: "rgba(254,151,185,0.15)", filter: "blur(70px)" }}
        />
        <div
          className="absolute top-[200px] right-[-30px] w-[200px] h-[400px] rounded-full"
          style={{ background: "rgba(214,190,255,0.1)", filter: "blur(60px)" }}
        />
        <div
          className="absolute bottom-[-80px] left-[60px] w-[260px] h-[360px] rounded-full"
          style={{ background: "rgba(48,41,54,0.4)", filter: "blur(50px)" }}
        />
      </div>

      {/* ── Progress bar: FIXED at top, never slides ── */}
      <div className="relative z-20 shrink-0 flex justify-center pt-[60px] pb-10 px-8">
        <ProgressBar step={step} />
      </div>

      {/* ── Screen body: only this part slides ── */}
      <div className="relative z-10 flex-1 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
            className="w-full"
          >
            {screens[step]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
