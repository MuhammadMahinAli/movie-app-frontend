"use client";

import { useRef, useState, KeyboardEvent, ClipboardEvent } from "react";
import { motion } from "motion/react";
import Image from "next/image";

interface OtpVerificationPageProps {
  email?: string;
  onBack: () => void;
  onVerified?: () => void;
}

export default function OtpVerificationPage({
  email = "director@MoviePartner.com",
  onBack,
  onVerified,
}: OtpVerificationPageProps) {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  // Individual refs — never call useRef inside arrays or loops
  const ref0 = useRef<HTMLInputElement>(null);
  const ref1 = useRef<HTMLInputElement>(null);
  const ref2 = useRef<HTMLInputElement>(null);
  const ref3 = useRef<HTMLInputElement>(null);
  const inputRefs = [ref0, ref1, ref2, ref3];

  const focusAt = (i: number) => inputRefs[i]?.current?.focus();

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (/^\d$/.test(e.key)) {
      // Always intercept digit keys so we control the value directly
      e.preventDefault();
      const next = [...digits];
      next[index] = e.key;
      setDigits(next);
      if (index < 3) focusAt(index + 1);
    } else if (e.key === "Backspace") {
      e.preventDefault();
      if (digits[index]) {
        const next = [...digits];
        next[index] = "";
        setDigits(next);
      } else if (index > 0) {
        const next = [...digits];
        next[index - 1] = "";
        setDigits(next);
        focusAt(index - 1);
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      focusAt(index - 1);
    } else if (e.key === "ArrowRight" && index < 3) {
      focusAt(index + 1);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    const next = ["", "", "", ""];
    pasted.split("").forEach((ch, i) => { next[i] = ch; });
    setDigits(next);
    focusAt(Math.min(pasted.length, 3));
  };

  const isComplete = digits.every((d) => d !== "");

  return (
    <div className="relative w-full min-h-screen bg-[#110d15] flex flex-col items-center justify-center overflow-hidden">

      {/* Ambient glows */}
      <div
        className="absolute top-[-10%] left-[-10%] right-1/2 bottom-[83%] rounded-full pointer-events-none"
        style={{ background: "rgba(254,151,185,0.1)", filter: "blur(60px)" }}
      />
      <div
        className="absolute top-[88%] left-[60%] right-[-10%] bottom-[-10%] rounded-full pointer-events-none"
        style={{ background: "rgba(214,190,255,0.1)", filter: "blur(50px)" }}
      />

      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute left-6 top-6 z-20 flex items-center justify-center w-12 h-12 rounded-full transition-colors hover:bg-white/10"
        style={{
          backdropFilter: "blur(6px)",
          background: "rgba(22,18,26,0.5)",
          border: "1px solid rgba(75,70,79,0.15)",
        }}
      >
        <div className="relative w-4 h-4">
          <Image src="/assets/signin/backarrow.svg" alt="Back" fill className="object-contain" />
        </div>
      </button>

      {/* Main content */}
      <div className="relative w-full max-w-[420px] px-6 flex flex-col gap-8">

        {/* Card */}
        <div className="relative w-full">

          {/* Floating ticket badge */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, ease: "backOut" }}
            className="absolute left-1/2 -translate-x-1/2 -top-10 z-10"
          >
            <div
              className="relative flex items-center justify-center w-20 h-20 rounded-full"
              style={{
                background: "#302936",
                border: "1px solid rgba(75,70,79,0.2)",
                boxShadow: "0 10px 20px 0 rgba(254,151,185,0.25)",
              }}
            >
              <div className="relative w-[30px] h-6">
                <Image src="/assets/ticket-icon.svg" alt="ticket" fill className="object-contain" />
              </div>
              {/* Little sparkle */}
              <div className="absolute top-1 right-1 w-[13px] h-[13px]">
                <Image src="/assets/sparkles.svg" alt="" fill className="object-contain" />
              </div>
            </div>
          </motion.div>

          {/* Glass card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full overflow-hidden rounded-[48px] flex flex-col items-center gap-0 pt-[72px] pb-8 px-8"
            style={{
              backdropFilter: "blur(20px)",
              background: "rgba(29,24,33,0.6)",
              border: "1px solid rgba(75,70,79,0.15)",
              boxShadow: "0 20px 80px 0 rgba(0,0,0,0.6)",
            }}
          >
            {/* Heading */}
            <h1
              className="text-[30px] font-extrabold tracking-[-0.75px] text-center mb-3 bg-clip-text text-transparent"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                backgroundImage: "linear-gradient(167deg, #faf0fd 0%, #d6beff 100%)",
              }}
            >
              Enter Code
            </h1>

            {/* Subtitle */}
            <div className="text-center mb-8 max-w-[280px]">
              <p
                className="text-[14px] text-[#b0a8b4] leading-[22.75px]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                We&apos;ve sent a 4-digit magic pass to
              </p>
              <p
                className="text-[14px] font-semibold text-[#fff9e4] leading-[22.75px]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                {email}
              </p>
            </div>

            {/* OTP inputs */}
            <div className="flex gap-4 justify-center mb-8 w-full">
              {digits.map((digit, i) => (
                <div key={i} className="relative w-[60px] h-[72px]">
                  <input
                    ref={inputRefs[i]}
                    type="text"
                    inputMode="numeric"
                    value={digit}
                    onChange={() => {/* controlled via onKeyDown */}}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    onPaste={handlePaste}
                    onFocus={(e) => { setFocusedIndex(i); e.target.select(); }}
                    onBlur={() => setFocusedIndex(null)}
                    className="w-full h-full rounded-[32px] text-center text-[30px] font-bold bg-[#231d28] outline-none transition-all duration-150"
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      color: digit ? "#faf0fd" : "rgba(176,168,180,0.3)",
                      border: focusedIndex === i
                        ? "2px solid #fe97b9"
                        : digit
                          ? "1px solid rgba(254,151,185,0.6)"
                          : "1px solid #6b7280",
                      boxShadow: focusedIndex === i
                        ? "inset 0 2px 10px 1px rgba(0,0,0,0.5), 0 0 0 3px rgba(254,151,185,0.25), 0 0 16px 0 rgba(254,151,185,0.2)"
                        : digit
                          ? "inset 0 2px 10px 1px rgba(0,0,0,0.5), 0 0 0 1px rgba(254,151,185,0.2)"
                          : "inset 0 2px 10px 1px rgba(0,0,0,0.5)",
                      caretColor: "transparent",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Confirm button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onVerified}
              disabled={!isComplete}
              className="relative w-full h-16 rounded-[48px] flex items-center justify-center gap-2 overflow-hidden transition-opacity"
              style={{
                backgroundImage: "linear-gradient(167deg, #fe97b9 0%, #e582a4 100%)",
                boxShadow: "0 10px 30px 0 rgba(254,151,185,0.4)",
                opacity: isComplete ? 1 : 0.6,
              }}
            >
              {/* Inner gloss highlight */}
              <div
                className="absolute inset-0 rounded-[48px] pointer-events-none"
                style={{ boxShadow: "inset 0 3px 6px 0 rgba(255,255,255,0.5)" }}
              />
              <span
                className="text-[18px] font-bold text-[#faf0fd] drop-shadow-sm"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Confirm Access
              </span>
              <div className="relative w-[19px] h-4 shrink-0">
                <Image src="/assets/signin/arrow.svg" alt="" fill className="object-contain" />
              </div>
            </motion.button>
          </motion.div>
        </div>

        {/* Resend link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2"
        >
          <span
            className="text-[14px] text-[#b0a8b4]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            Lost in the lobby?
          </span>
          <button
            className="text-[14px] text-[#fe97b9] hover:text-[#faf0fd] transition-colors"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            Resend Code
          </button>
        </motion.div>
      </div>
    </div>
  );
}
