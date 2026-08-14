"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";

export default function DesktopLanding() {
  const [phone, setPhone] = useState("");

  return (
    <div
      className="relative flex flex-col items-start w-full min-h-screen overflow-hidden"
      style={{ background: "linear-gradient(90deg, #110d15 0%, #110d15 100%)" }}
    >
      {/* ── Top Navigation ── */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{
          backdropFilter: "blur(12px)",
          background: "rgba(17,13,21,0.8)",
          boxShadow: "0 4px 30px 0 rgba(254,151,185,0.1)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="relative w-[22px] h-[22px] shrink-0">
            <Image src="/assets/logo-icon.svg" alt="MoviePartner logo" fill className="object-contain" />
          </div>
          <span
            className="text-2xl font-extrabold italic tracking-[-0.6px] bg-clip-text text-transparent"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              backgroundImage: "linear-gradient(168deg, #fe97b9 0%, #e582a4 100%)",
            }}
          >
            MoviePartner
          </span>
        </div>
        <div className="relative w-[20px] h-[20px]">
          <Image src="/assets/nav-btn.svg" alt="menu" fill className="object-contain" />
        </div>
      </motion.nav>

      {/* ── Main Content Canvas ── */}
      <div className="relative flex flex-col items-center justify-center w-full min-h-screen pt-[72px]">

        {/* Background floating decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Star top-left */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 12 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="absolute left-[42px] top-[272px] w-[50px] h-[48px]"
          >
            <Image src="/assets/decor-star.svg" alt="" fill className="object-contain" />
          </motion.div>

          {/* Wand top-right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: -12 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            className="absolute right-[76px] top-[366px] w-[32px] h-[40px]"
          >
            <Image src="/assets/decor-wand.svg" alt="" fill className="object-contain" />
          </motion.div>

          {/* Diamond bottom-left */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 45 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            className="absolute bottom-[257px] left-[300px] w-[96px] h-[96px]"
          >
            <Image src="/assets/decor-diamond.svg" alt="" fill className="object-contain" />
          </motion.div>

          {/* Film reel bottom-center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
            className="absolute bottom-[80px] right-[427px] w-[48px] h-[37px]"
          >
            <Image src="/assets/decor-film.svg" alt="" fill className="object-contain" />
          </motion.div>
        </div>

        {/* ── Testimonial Sticker (bottom-left) ── */}
        <motion.div
          initial={{ opacity: 0, x: -40, rotate: 0 }}
          animate={{ opacity: 1, x: 0, rotate: -15 }}
          transition={{ delay: 0.8, duration: 0.7, ease: "easeOut" }}
          className="absolute bottom-[140px] left-[24px] z-10"
        >
          <div
            className="max-w-[200px] rounded-[32px] p-[25px] flex flex-col gap-[7.5px]"
            style={{
              background: "#302936",
              border: "1px solid rgba(254,151,185,0.2)",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
            }}
          >
            {/* Stars */}
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="relative w-[12px] h-[11px]">
                  <Image src="/assets/star-rating.svg" alt="" fill className="object-contain" />
                </div>
              ))}
            </div>
            <p
              className="text-[12px] leading-[16px] italic text-[#faf0fd]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              &ldquo;<span className="not-italic font-semibold">MoviePartner</span> makes every movie night feel like a premiere!&rdquo;
            </p>
            <p
              className="text-[10px] leading-[15px] font-semibold text-[#fe97b9]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              - @MovieMagic
            </p>
          </div>
        </motion.div>

        {/* ── Movie Poster Sticker (top-right) ── */}
        <motion.div
          initial={{ opacity: 0, x: 40, rotate: 0 }}
          animate={{ opacity: 1, x: 0, rotate: 10 }}
          transition={{ delay: 0.7, duration: 0.7, ease: "easeOut" }}
          className="absolute right-[24px] top-[80px] z-10"
        >
          <div className="relative w-[128px] h-[192px] rounded-[6px] overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
            <Image src="/assets/movie-poster.png" alt="Movie poster" fill className="object-cover grayscale" />
            {/* Heart badge */}
            <div className="absolute top-[-16px] right-[-16px] w-[33px] h-[27px]">
              <Image src="/assets/heart-badge.svg" alt="" fill className="object-contain" />
            </div>
          </div>
        </motion.div>

        {/* ── Central Hero Section ── */}
        <div className="relative w-full max-w-[896px] mx-auto flex flex-col items-center">

          {/* Phone Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9, ease: "easeOut" }}
            className="relative flex items-center justify-center mb-8"
          >
            {/* Glow */}
            <div
              className="absolute inset-[-68px] rounded-full blur-[50px]"
              style={{ background: "rgba(254,151,185,0.2)" }}
            />

            {/* Phone frame */}
            <div
              className="relative w-[256px] h-[320px] rounded-[48px] flex items-center justify-center p-[4px]"
              style={{
                background: "#1d1821",
                border: "4px solid #fe97b9",
                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
                transform: "rotate(2deg) scale(1.05)",
              }}
            >
              {/* Phone face */}
              <div className="flex flex-col items-center gap-4">
                <div className="flex gap-4">
                  <div className="w-4 h-4 rounded-full bg-[#faf0fd]" />
                  <div className="w-4 h-4 rounded-full bg-[#faf0fd]" />
                </div>
                <div className="w-12 border-b-4 border-[#faf0fd] rounded-full" />
              </div>

              {/* ADMIT ONE ticket */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                animate={{ opacity: 1, scale: 1, rotate: 12 }}
                transition={{ delay: 0.6, duration: 0.6, ease: "backOut" }}
                className="absolute bottom-[-48px] right-[-52px]"
              >
                <div
                  className="flex items-center gap-2 px-4 py-3 rounded-[32px]"
                  style={{
                    background: "#d6beff",
                    boxShadow: "0 20px 25px -5px rgba(0,0,0,0.15), 0 8px 10px -6px rgba(0,0,0,0.1)",
                  }}
                >
                  <div className="relative w-5 h-4">
                    <Image src="/assets/ticket-icon.svg" alt="" fill className="object-contain" />
                  </div>
                  <span
                    className="text-[18px] font-bold text-[#3c2a5f]"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    ADMIT ONE
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Sparkles */}
            <div className="absolute top-[-20px] right-[-20px] w-[33px] h-[33px]">
              <Image src="/assets/sparkles.svg" alt="" fill className="object-contain" />
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="text-center mb-6"
          >
            <h1
              className="text-[72px] font-extrabold italic leading-[72px] tracking-[-3.6px] text-[#faf0fd]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Psst! MoviePartner is
              <br />
              better on{" "}
              <span className="text-[#fe97b9]">your</span>
              <br />
              <span className="text-[#fe97b9]">phone!</span>{" "}
              <span className="not-italic font-normal">🍿</span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="text-[20px] leading-[28px] text-[#b0a8b4] text-center max-w-[560px] mb-12 px-8"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            Experience the magic of cinema with social stickers, neon glows, and seamless movie planning designed specifically for your vertical screen.
          </motion.p>

          {/* ── Conversion Card ── */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            className="relative flex gap-8 items-center rounded-[48px] p-[33px] mb-16 w-full max-w-[448px]"
            style={{
              backdropFilter: "blur(12px)",
              background: "rgba(29,24,33,0.5)",
              border: "1px solid rgba(75,70,79,0.2)",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.4)",
            }}
          >
            {/* QR Code */}
            <div className="flex flex-col items-center gap-3 shrink-0">
              <div
                className="w-[128px] h-[128px] rounded-[32px] p-2 flex items-center justify-center"
                style={{
                  background: "#17131b",
                  filter: "drop-shadow(0 0 10px rgba(214,190,255,0.4))",
                }}
              >
                <div className="relative w-full h-full">
                  <Image src="/assets/qr-code.png" alt="QR code to download MoviePartner" fill className="object-contain rounded-2xl" />
                </div>
              </div>
              <span
                className="text-[10px] tracking-[1px] uppercase font-semibold text-[#c8b1f0]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                SCAN TO PLAY
              </span>
            </div>

            {/* Divider */}
            <div className="w-px h-24 bg-[rgba(75,70,79,0.3)] shrink-0" />

            {/* Actions */}
            <div className="flex flex-col gap-4 flex-1 min-w-0">
              {/* Send Link button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 w-full h-[53px] rounded-[48px] text-white text-[13px] font-bold"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  backgroundImage: "linear-gradient(164deg, #fe97b9 0%, #e582a4 100%)",
                  filter: "drop-shadow(0 0 10px rgba(254,151,185,0.4))",
                }}
              >
                Send Link to Phone
                <div className="relative w-[19px] h-[16px]">
                  <Image src="/assets/send-arrow.svg" alt="" fill className="object-contain" />
                </div>
              </motion.button>

              {/* Phone input */}
              <div
                className="flex items-center justify-center w-full rounded-full px-6 py-[14px] overflow-hidden"
                style={{ background: "#231d28" }}
              >
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-transparent text-center text-[16px] outline-none placeholder:text-[rgba(176,168,180,0.5)] text-[#faf0fd]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Footer ── */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-12 py-6"
      >
        <span
          className="text-[10px] tracking-[1px] uppercase font-semibold text-[rgba(176,168,180,0.4)]"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
        >
          © 2026 Movie Partner STUDIOS
        </span>
        <div className="flex gap-6">
          {["PRIVACY", "TERMS", "SUPPORT"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-[10px] tracking-[1px] uppercase font-semibold text-[rgba(176,168,180,0.4)] hover:text-[#fe97b9] transition-colors duration-200"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              {link}
            </a>
          ))}
        </div>
      </motion.footer>
    </div>
  );
}
