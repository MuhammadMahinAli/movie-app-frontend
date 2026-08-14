"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";

const PS2 = "/assets/ProfileStep2";
const ALL_GENRES = ["Action", "Romance", "Sci-Fi", "Comedy", "Animation", "Horror", "Documentary"];
const LANGUAGES = ["English", "Spanish", "French", "Japanese", "Korean", "Hindi"];

interface ProfileStep2Props {
  onNext: () => void;
  onSkip?: () => void;
}

export default function ProfileStep2({ onNext, onSkip }: ProfileStep2Props) {
  const [selectedGenres, setSelectedGenres] = useState(new Set(["Action", "Romance", "Comedy"]));
  const [language, setLanguage] = useState("English");
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [socialMode, setSocialMode] = useState<"Online" | "Offline">("Online");
  const [timeFrom, setTimeFrom] = useState("08:00 PM");
  const [timeTo, setTimeTo] = useState("11:00 PM");
  const [theater, setTheater] = useState("");

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev => {
      const next = new Set(prev);
      next.has(genre) ? next.delete(genre) : next.add(genre);
      return next;
    });
  };

  return (
    <div className="relative w-full min-h-screen bg-[#110d15]">

      {/* ── Decorative: movie_edit icon — top-right, just below header ── */}
      <div
        className="absolute right-0 top-[72px] w-[120px] h-[120px] pointer-events-none opacity-20"
        style={{ transform: "rotate(12deg)", filter: "drop-shadow(0 10px 7.5px rgba(254,151,185,0.3))" }}
      >
        <Image src={`${PS2}/movieicon.svg`} alt="" fill className="object-contain" />
      </div>

      {/* ── Decorative: theaters symbol — left-center ── */}
      <div
        className="absolute left-0 top-[55%] w-[120px] h-[160px] pointer-events-none opacity-10"
        style={{ transform: "rotate(-10.62deg)", filter: "drop-shadow(0 10px 7.5px rgba(254,151,185,0.3))" }}
      >
        <Image src={`${PS2}/ticket.svg`} alt="" fill className="object-contain" />
      </div>

      {/* ── Main content ── */}
      <div className="relative flex flex-col items-start px-6 pt-[72px] pb-20 w-full max-w-[672px] mx-auto gap-10">

        {/* Header */}
        <div className="flex items-start justify-between w-full pt-[30px]">
          <div>
            <h1
              className="text-[36px] font-extrabold tracking-[-1.8px] text-[#faf0fd] leading-10"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Movie Vibe
            </h1>
            <p
              className="text-[16px] text-[#c8b1f0] leading-6 mt-1 max-w-[280px]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              Tell us what makes your heart skip a frame.
            </p>
          </div>
          <div className="relative w-10 h-8 shrink-0 mt-1">
            <Image src={`${PS2}/movieicon.svg`} alt="" fill className="object-contain" />
          </div>
        </div>

        {/* Preference form */}
        <div className="flex flex-col gap-8 w-full">

          {/* Favorite Genres */}
          <div className="relative flex flex-col gap-5">
            <div className="flex items-center gap-3">
              {/* shapes/sticker icon for genre category */}
              <div className="relative w-5 h-5 shrink-0">
                <Image src={`${PS2}/favspot.svg`} alt="" fill className="object-contain" />
              </div>
              <h2
                className="text-[20px] font-bold text-[#faf0fd]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Favorite Genres
              </h2>
              {/* Floating ticket decoration — right edge of heading row */}
              <div className="relative w-6 h-7 ml-auto shrink-0">
                <Image src={`${PS2}/ticket.svg`} alt="" fill className="object-contain" />
              </div>
            </div>

            <div className="flex flex-wrap gap-[10px]">
              {ALL_GENRES.map(genre => {
                const active = selectedGenres.has(genre);
                return (
                  <button
                    key={genre}
                    onClick={() => toggleGenre(genre)}
                    className="flex items-center gap-2 px-[22px] py-3 rounded-full text-[14px] font-bold transition-all duration-200"
                    style={{
                      fontFamily: "'Be Vietnam Pro', sans-serif",
                      ...(active ? {
                        background: "rgba(254,151,185,0.1)",
                        border: "2px solid #fe97b9",
                        color: "#fe97b9",
                      } : {
                        background: "#1d1821",
                        border: "2px solid transparent",
                        color: "#faf0fd",
                      }),
                    }}
                  >
                    {genre}
                    <div className="relative w-[11.667px] h-[11.667px] shrink-0">
                      <Image
                        src={active ? `${PS2}/tick.svg` : `${PS2}/search.svg`}
                        alt=""
                        fill
                        className="object-contain"
                        style={{ opacity: active ? 1 : 0.35 }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bento controls */}
          <div className="flex flex-col gap-6">

            {/* Language */}
            <div
              className="relative bg-[#1d1821] rounded-[48px] p-6 flex flex-col gap-4"
              style={{ boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)" }}
            >
              <div className="flex items-center gap-2">
                <div className="relative w-[16.667px] h-[16.667px] shrink-0">
                  <Image src={`${PS2}/language.svg`} alt="" fill className="object-contain" />
                </div>
                <span
                  className="text-[14px] font-bold tracking-[0.7px] uppercase text-[#d6beff]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  Language
                </span>
              </div>
              <div className="relative">
                <button
                  onClick={() => setShowLangDropdown(v => !v)}
                  className="w-full bg-[#302936] rounded-[32px] px-4 h-12 flex items-center justify-between"
                >
                  <span
                    className="text-[16px] text-[#faf0fd]"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                  >
                    {language}
                  </span>
                  <div
                    className="relative w-6 h-6 shrink-0"
                    style={{ transform: showLangDropdown ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
                  >
                    <Image src={`${PS2}/dropdown.svg`} alt="" fill className="object-contain" />
                  </div>
                </button>
                {showLangDropdown && (
                  <div
                    className="absolute top-14 left-0 right-0 bg-[#302936] rounded-[24px] overflow-hidden z-10"
                    style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}
                  >
                    {LANGUAGES.map(lang => (
                      <button
                        key={lang}
                        onClick={() => { setLanguage(lang); setShowLangDropdown(false); }}
                        className="w-full px-4 py-3 text-left text-[15px] hover:bg-[#3d3547] transition-colors"
                        style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: lang === language ? "#fe97b9" : "#faf0fd" }}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Social Mode */}
            <div
              className="bg-[#1d1821] rounded-[48px] p-6 flex flex-col gap-4"
              style={{ boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)" }}
            >
              <div className="flex items-center gap-2">
                <div className="relative w-[18.333px] h-[17.833px] shrink-0">
                  <Image src={`${PS2}/socialmode.svg`} alt="" fill className="object-contain" />
                </div>
                <span
                  className="text-[14px] font-bold tracking-[0.7px] uppercase text-[#d6beff]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  Social Mode
                </span>
              </div>
              <div className="flex bg-[#302936] rounded-full p-1">
                {(["Online", "Offline"] as const).map(mode => (
                  <button
                    key={mode}
                    onClick={() => setSocialMode(mode)}
                    className="flex-1 py-2 rounded-full text-[14px] font-bold text-center transition-all duration-200"
                    style={{
                      fontFamily: "'Be Vietnam Pro', sans-serif",
                      ...(socialMode === mode ? {
                        background: "#fe97b9",
                        color: "white",
                        boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                      } : { color: "#b0a8b4" }),
                    }}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Showtimes */}
            <div
              className="bg-[#1d1821] rounded-[48px] p-6 flex flex-col gap-4"
              style={{ boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)" }}
            >
              <div className="flex items-center gap-2">
                <div className="relative w-[16.667px] h-[16.667px] shrink-0">
                  <Image src={`${PS2}/clock.svg`} alt="" fill className="object-contain" />
                </div>
                <span
                  className="text-[14px] font-bold tracking-[0.7px] uppercase text-[#d6beff]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  Preferred Showtimes
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={timeFrom}
                  onChange={e => setTimeFrom(e.target.value)}
                  className="flex-1 bg-[#302936] rounded-[32px] px-3 py-3 text-[20px] font-bold text-[#faf0fd] outline-none text-center min-w-0"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                />
                <span
                  className="text-[16px] font-bold text-[#b0a8b4] shrink-0"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  to
                </span>
                <input
                  type="text"
                  value={timeTo}
                  onChange={e => setTimeTo(e.target.value)}
                  className="flex-1 bg-[#302936] rounded-[32px] px-3 py-3 text-[20px] font-bold text-[#faf0fd] outline-none text-center min-w-0"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                />
              </div>
            </div>

            {/* Favorite Spot */}
            <div className="bg-[#231d28] rounded-[32px] p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="relative w-5 h-5 shrink-0">
                  <Image src={`${PS2}/favspot.svg`} alt="" fill className="object-contain" />
                </div>
                <h2
                  className="text-[20px] font-bold text-[#faf0fd]"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Your Favorite Spot
                </h2>
              </div>
              <p
                className="text-[14px] text-[#b0a8b4] leading-5"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                Search for local theaters or add nicknames
              </p>
              <div className="relative">
                <div className="absolute left-[19px] top-[20px] w-[18px] h-[18px] pointer-events-none">
                  <Image src={`${PS2}/search.svg`} alt="" fill className="object-contain" />
                </div>
                <input
                  type="text"
                  value={theater}
                  onChange={e => setTheater(e.target.value)}
                  placeholder="e.g. AMC Empire 25,"
                  className="w-full bg-[#302936] rounded-[48px] pl-[48px] pr-4 py-[19px] text-[16px] text-[#faf0fd] placeholder:text-[#6b7280] outline-none"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)" }}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-4 pt-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onNext}
              className="w-full py-5 rounded-[48px] flex items-center justify-center gap-3"
              style={{
                backgroundImage: "linear-gradient(to right, #fe97b9, #e582a4)",
                boxShadow: "0 20px 20px rgba(254,151,185,0.3)",
              }}
            >
              <span
                className="text-[20px] font-extrabold text-white tracking-[-0.5px]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Next: Scene Partner
              </span>
              <div className="relative w-[19px] h-4 shrink-0">
                <Image src={`${PS2}/arrow.svg`} alt="" fill className="object-contain" />
              </div>
            </motion.button>
            <button
              onClick={onSkip}
              className="py-4 text-[16px] font-bold text-[#b0a8b4] text-center hover:text-[#faf0fd] transition-colors"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              Skip for now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
