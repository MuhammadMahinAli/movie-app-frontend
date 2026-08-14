"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";

const LOGIN = "/assets/login";

interface LoginPageProps {
  onCreateAccount: () => void;
  onLogin?: () => void;
}

export default function LoginPage({ onCreateAccount, onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="relative w-full min-h-screen bg-[#110d15] flex flex-col" style={{ overflow: "clip" }}>

      {/* ── Top App Bar — sticky ── */}
      <div
        className="sticky top-0 z-20 shrink-0 flex items-center gap-2 px-6 py-4"
        style={{
          backdropFilter: "blur(12px)",
          background: "rgba(17,13,21,0.8)",
          boxShadow: "0 4px 30px 0 rgba(254,151,185,0.1)",
        }}
      >
        <div className="relative w-[22px] h-[22px] shrink-0">
          <Image src={`${LOGIN}/logostars.svg`} alt="" fill className="object-contain" />
        </div>
        <span
          className="text-[24px] font-extrabold italic tracking-[-0.6px]"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundImage: "linear-gradient(168deg, #fe97b9 0%, #e582a4 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          MoviePartner
        </span>
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-7">

        {/* Ambient blobs */}
        <div className="absolute top-20 left-[10%] right-[24%] h-64 rounded-full bg-[#fe97b9] opacity-20 blur-[32px] pointer-events-none" />
        <div className="absolute bottom-20 left-[-8%] right-[10%] h-96 rounded-full bg-[#d6beff] opacity-10 blur-[32px] pointer-events-none" />

        {/* Auth Card container */}
        <div className="relative w-full max-w-[480px]">

          {/* ── Floating movie icon badge (right, outside card) ── */}
          <div className="absolute right-[-54px] top-[38%] z-10 pointer-events-none opacity-40">
            <div className="relative w-[66px] h-[66px]">
              <Image src={`${LOGIN}/movieicon.svg`} alt="" fill className="object-contain" style={{ transform: "rotate(45deg)" }} />
            </div>
          </div>

          {/* ── Floating icon sticker (top-right, outside card) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5, ease: "backOut" }}
            className="absolute right-[-30px] top-[-57px] z-10"
            style={{ transform: "rotate(12deg)" }}
          >
            <div
              className="relative flex items-center justify-center w-24 p-[17px] rounded-[48px]"
              style={{
                background: "#302936",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
              }}
            >
              <div className="relative w-[30px] h-6 shrink-0">
                <Image src={`${LOGIN}/icon.svg`} alt="" fill className="object-contain" />
              </div>
            </div>
          </motion.div>

          {/* ── Floating star badge (bottom-left, outside card) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.5, ease: "backOut" }}
            className="absolute bottom-[-18px] left-[-20px] z-10"
            style={{ transform: "rotate(-12deg)" }}
          >
            <div
              className="relative w-[60px] h-[60px] rounded-full flex items-center justify-center"
              style={{
                backdropFilter: "blur(6px)",
                background: "rgba(247,238,150,0.2)",
                border: "1px solid rgba(255,249,228,0.2)",
              }}
            >
              <div className="relative w-[24px] h-[32px]">
                <Image src={`${LOGIN}/star.svg`} alt="" fill className="object-contain" />
              </div>
            </div>
          </motion.div>

          {/* ── Card Surface ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full overflow-hidden rounded-[48px] flex flex-col gap-8 p-[41px]"
            style={{
              backdropFilter: "blur(15px)",
              background: "rgba(29,24,33,0.6)",
              border: "1px solid rgba(255,255,255,0.05)",
              boxShadow: "0 32px 64px 0 rgba(0,0,0,0.5)",
            }}
          >
            {/* Inner glow */}
            <div
              className="absolute w-48 h-48 rounded-full pointer-events-none"
              style={{
                top: -96,
                left: -96,
                background: "rgba(254,151,185,0.2)",
                filter: "blur(40px)",
              }}
            />

            {/* ── Card Header ── */}
            <div className="flex flex-col items-center gap-2">
              {/* Sparkles icon */}
              <div className="h-16 w-full relative flex justify-center mb-0">
                <div
                  className="absolute flex items-center justify-center w-16 h-16 rounded-[32px]"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #fe97b9 0%, #e582a4 100%)",
                    transform: "rotate(-3deg)",
                    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
                    top: -1.6,
                  }}
                >
                  <div className="relative w-[27.5px] h-[27.5px]">
                    <Image src={`${LOGIN}/sparkles.svg`} alt="" fill className="object-contain" />
                  </div>
                </div>
              </div>

              {/* Heading */}
              <div className="flex flex-col items-center pt-4">
                <h1
                  className="text-[36px] font-extrabold tracking-[-0.9px] text-white text-center leading-[45px]"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Ready for
                </h1>
                <h1
                  className="text-[36px] font-extrabold italic tracking-[-0.9px] text-center leading-[45px] bg-clip-text text-transparent"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    backgroundImage: "linear-gradient(to right, #fe97b9, #d6beff)",
                  }}
                >
                  Movie Magic?
                </h1>
              </div>

              {/* Subtitle */}
              <p
                className="text-[16px] text-[#b0a8b4] text-center leading-6"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                Step into your cinematic dreamscape.
              </p>
            </div>

            {/* ── Form ── */}
            <div className="flex flex-col gap-6 pt-2">

              {/* Email field */}
              <div className="relative flex flex-col gap-0">
                <label
                  className="text-[14px] font-semibold tracking-[1.4px] uppercase text-[#d6beff] opacity-80 pl-2 mb-2"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="popcorn@dream.com"
                    className="w-full bg-[#231d28] rounded-[32px] px-[26px] py-5 text-[16px] text-[#faf0fd] placeholder:text-[rgba(176,168,180,0.5)] outline-none border-2 border-transparent focus:border-[rgba(254,151,185,0.4)] transition-colors"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="flex flex-col gap-0">
                <div className="flex items-center justify-between px-2 mb-2">
                  <label
                    className="text-[14px] font-semibold tracking-[1.4px] uppercase text-[#d6beff] opacity-80"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                  >
                    Password
                  </label>
                  <button
                    className="text-[12px] text-[#b0a8b4] hover:text-[#faf0fd] transition-colors"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                  >
                    Forgot?
                  </button>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#231d28] rounded-[32px] px-[26px] py-5 text-[16px] text-[#faf0fd] placeholder:text-[rgba(176,168,180,0.5)] outline-none border-2 border-transparent focus:border-[rgba(254,151,185,0.4)] transition-colors"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                />
              </div>

              {/* Primary button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onLogin}
                className="relative w-full py-4 rounded-[48px] flex items-center justify-center gap-2 overflow-hidden"
                style={{
                  backgroundImage: "linear-gradient(167deg, #fe97b9 0%, #e582a4 100%)",
                  boxShadow: "0 10px 20px 0 rgba(254,151,185,0.3)",
                }}
              >
                <span
                  className="text-[18px] font-bold text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Enter Cinema
                </span>
                <div className="relative w-[19px] h-4 shrink-0">
                  <Image src={`${LOGIN}/arrow.svg`} alt="" fill className="object-contain" />
                </div>
              </motion.button>
            </div>

            {/* ── Divider ── */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex-1 h-px" style={{ backgroundImage: "linear-gradient(to right, rgba(75,70,79,0), rgba(75,70,79,0.3))" }} />
              <span
                className="text-[12px] font-semibold tracking-[2.4px] uppercase text-[#b0a8b4] shrink-0"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                Or continue with
              </span>
              <div className="flex-1 h-px" style={{ backgroundImage: "linear-gradient(to left, rgba(75,70,79,0), rgba(75,70,79,0.3))" }} />
            </div>

            {/* ── Social Auth ── */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {/* Google */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-3 px-4 py-[13px] rounded-[32px]"
                style={{
                  background: "#29232f",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <div
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-white shrink-0"
                >
                  <div className="relative w-4 h-4">
                    <Image src={`${LOGIN}/google.svg`} alt="" fill className="object-contain" />
                  </div>
                </div>
                <span
                  className="text-[14px] font-semibold text-[#faf0fd]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  Google
                </span>
              </motion.button>

              {/* Apple */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-3 px-4 py-[13px] rounded-[32px]"
                style={{
                  background: "#29232f",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <div
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-black shrink-0"
                >
                  <div className="relative w-4 h-4">
                    <Image src={`${LOGIN}/apple.svg`} alt="" fill className="object-contain" />
                  </div>
                </div>
                <span
                  className="text-[14px] font-semibold text-[#faf0fd]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  Apple
                </span>
              </motion.button>
            </div>

            {/* ── Footer ── */}
            <div className="flex items-center justify-center">
              <p
                className="text-[16px] text-[#b0a8b4] text-center"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                New here?{" "}
                <button
                  onClick={onCreateAccount}
                  className="font-semibold text-[#d6beff] hover:text-[#faf0fd] transition-colors"
                >
                  Create an Account
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
