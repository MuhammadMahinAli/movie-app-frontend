"use client";

import Image from "next/image";
import { motion } from "motion/react";

const AVATARS = [
  { src: "/assets/avatar-1.png", alt: "User 1" },
  { src: "/assets/avatar-2.png", alt: "User 2" },
  { src: "/assets/avatar-3.png", alt: "User 3" },
];

const FILM_STRIP_COUNT = 8;

interface MobileSplashProps {
  onGetStarted?: () => void;
  onSignIn?: () => void;
}

export default function MobileSplash({ onGetStarted, onSignIn }: MobileSplashProps) {
  return (
    <div className="relative flex flex-col items-center justify-center w-full h-full min-h-screen bg-[#110d15] overflow-hidden">

      {/* ── Ambient Background Lights ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Bottom-left purple gradient */}
        <div
          className="absolute bottom-[-88px] left-[-98px] w-[585px] h-[530px] rounded-full"
          style={{
            background: "linear-gradient(to top, rgba(214,190,255,0.2), rgba(214,190,255,0))",
            filter: "blur(60px)",
          }}
        />
        {/* Middle-left pink blob */}
        <div
          className="absolute top-[177px] left-[39px] w-[256px] h-[256px] rounded-full"
          style={{
            background: "rgba(254,151,185,0.1)",
            filter: "blur(50px)",
          }}
        />
        {/* Middle-right purple blob */}
        <div
          className="absolute top-[354px] right-[39px] w-[320px] h-[320px] rounded-full"
          style={{
            background: "rgba(214,190,255,0.1)",
            filter: "blur(50px)",
          }}
        />
      </div>

      {/* ── Film Strip Borders ── */}
      <div className="absolute left-4 top-0 bottom-0 w-8 flex flex-col justify-between py-8 opacity-20 pointer-events-none">
        {Array.from({ length: FILM_STRIP_COUNT }).map((_, i) => (
          <div
            key={i}
            className="aspect-square w-full rounded-[2px]"
            style={{ background: "rgba(176,168,180,0.2)" }}
          />
        ))}
      </div>
      <div className="absolute right-4 top-0 bottom-0 w-8 flex flex-col justify-between py-8 opacity-20 pointer-events-none">
        {Array.from({ length: FILM_STRIP_COUNT }).map((_, i) => (
          <div
            key={i}
            className="aspect-square w-full rounded-[2px]"
            style={{ background: "rgba(176,168,180,0.2)" }}
          />
        ))}
      </div>

      {/* ── Main Content ── */}
      <div className="relative w-full max-w-[390px] mx-auto px-8 flex flex-col items-center">

        {/* Hero Illustration Container */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-[288px] h-[288px] mb-0"
        >
          {/* Background cloud glow */}
          <div
            className="absolute inset-[-10%_-20%] rounded-full"
            style={{
              backdropFilter: "blur(32px)",
              background: "rgba(48,41,54,0.4)",
            }}
          />

          {/* Hero star characters */}
          <div className="relative w-full h-full">
            <Image
              src="/assets/hero-stars.png"
              alt="Two star characters sharing popcorn"
              fill
              className="object-contain relative z-10"
              priority
            />
          </div>

          {/* Floating sticker: Movie icon (top-left) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: -12 }}
            transition={{ delay: 0.4, duration: 0.6, ease: "backOut" }}
            className="absolute top-[-26px] left-[-17px] z-20"
          >
            <div
              className="w-[70px] h-[70px] rounded-[50px] flex items-center justify-center"
              style={{
                background: "#231d28",
                border: "1px solid rgba(75,70,79,0.15)",
                boxShadow: "0 20px 25px -5px rgba(0,0,0,0.15), 0 8px 10px -6px rgba(0,0,0,0.1)",
              }}
            >
              <div className="relative w-[36px] h-[36px]">
                <Image src="/assets/movieicon.svg" alt="movie" fill className="object-contain" />
              </div>
            </div>
          </motion.div>

          {/* Floating sticker: Star (bottom-right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 12 }}
            transition={{ delay: 0.5, duration: 0.6, ease: "backOut" }}
            className="absolute bottom-[-29px] right-[-41px] z-20"
          >
            <div
              className="w-[70px] h-[70px] rounded-[100px] flex items-center justify-center"
              style={{
                background: "#f7ee96",
                border: "1px solid rgba(75,70,79,0.15)",
                boxShadow: "0 20px 25px -5px rgba(0,0,0,0.15), 0 8px 10px -6px rgba(0,0,0,0.1)",
              }}
            >
              <div className="relative w-[36px] h-[36px]">
                <Image src="/assets/star.svg" alt="star" fill className="object-contain" />
              </div>
            </div>
          </motion.div>

          {/* Floating sticker: Ticket (right-center) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: -6 }}
            transition={{ delay: 0.6, duration: 0.6, ease: "backOut" }}
            className="absolute top-[30%] right-[-42px] z-20"
          >
            <div
              className="w-[55px] h-[55px] rounded-full flex items-center justify-center"
              style={{
                background: "#302936",
                border: "1px solid rgba(75,70,79,0.15)",
                boxShadow: "0 10px 15px -3px rgba(0,0,0,0.15), 0 4px 6px -4px rgba(0,0,0,0.1)",
              }}
            >
              <div className="relative w-[28px] h-[28px]">
                <Image src="/assets/ticket.svg" alt="ticket" fill className="object-contain" />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Brand Identity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-4 mt-16 mb-10"
        >
          <h1
            className="text-[50px] font-extrabold italic leading-[60px] tracking-[-3px] bg-clip-text text-transparent text-center"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              backgroundImage: "linear-gradient(169deg, #fe97b9 0%, #e582a4 100%)",
              filter: "drop-shadow(0 0 7.5px rgba(254,151,185,0.4))",
            }}
          >
            MoviePartner
          </h1>
          <p
            className="text-[18px] leading-[28px] font-medium tracking-[0.45px] text-[#d6beff] text-center opacity-90 max-w-[280px]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            Discover movie magic with your favorite people.
          </p>
        </motion.div>

        {/* ── Action Buttons ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6 w-full mb-10"
        >
          {/* Get Started */}
          <motion.button
            onClick={onGetStarted}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-5 rounded-[48px] text-white text-[20px] font-extrabold text-center"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              backgroundImage: "linear-gradient(168deg, #fe97b9 0%, #e582a4 100%)",
              boxShadow: "0 10px 30px 0 rgba(254,151,185,0.3)",
            }}
          >
            Get Started
          </motion.button>

          {/* Sign In */}
          <motion.button
            onClick={onSignIn}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-[21px] px-px rounded-[48px] flex items-center justify-center gap-2"
            style={{
              fontFamily: "'Be Vietnam Pro', sans-serif",
              backdropFilter: "blur(12px)",
              background: "#1d1822",
              border: "1px solid rgba(75,70,79,0.2)",
            }}
          >
            <div className="relative w-[18px] h-[18px]">
              <Image src="/assets/signin-icon.svg" alt="" fill className="object-contain" />
            </div>
            <span className="text-[16px] font-medium text-[#faf0fd]">Sign In</span>
          </motion.button>
        </motion.div>

        {/* ── Social Proof Strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
          className="flex items-center gap-3 px-6 py-[9px] rounded-full"
          style={{
            background: "#16121a",
            border: "1px solid rgba(75,70,79,0.1)",
          }}
        >
          {/* Stacked avatars */}
          <div className="flex">
            {AVATARS.map((avatar, i) => (
              <div
                key={i}
                className="relative w-[24px] h-[24px] rounded-full overflow-hidden border-2 border-[#110d15]"
                style={{ marginLeft: i === 0 ? 0 : "-8px", zIndex: AVATARS.length - i }}
              >
                <Image src={avatar.src} alt={avatar.alt} fill className="object-cover" />
              </div>
            ))}
          </div>
          <span
            className="text-[10px] font-semibold tracking-[1px] uppercase text-[rgba(94,88,16,0.8)]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            Join 2k+ Movie Lovers
          </span>
        </motion.div>
      </div>
    </div>
  );
}
