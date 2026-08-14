"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import Image from "next/image";

const PS1 = "/assets/ProfileStep1";
const AGE_TIERS = ["18-24", "25-34", "35-44", "45+"];

interface ProfileStep1Props {
  onNext: () => void;
  onSkip?: () => void;
}

export default function ProfileStep1({ onNext, onSkip }: ProfileStep1Props) {
  const [selectedAge, setSelectedAge] = useState("25-34");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setPhotoUrl(URL.createObjectURL(file));
  };

  return (
    <div className="relative w-full min-h-screen bg-[#110d15]">

      {/* ── Decorative: heart top-left ── */}
      <div
        className="absolute left-0 top-[80px] w-[48px] h-[48px] pointer-events-none opacity-40"
        style={{ transform: "rotate(-15deg)", filter: "drop-shadow(0 0 5px rgba(254,151,185,0.3))" }}
      >
        <Image src={`${PS1}/heart.svg`} alt="" fill className="object-contain" />
      </div>

      {/* ── Decorative: camera right side ── */}
      <div
        className="absolute right-0 top-[155px] w-[60px] h-[60px] pointer-events-none opacity-40"
        style={{ transform: "rotate(20deg)", filter: "drop-shadow(0 0 5px rgba(214,190,255,0.3))" }}
      >
        <Image src={`${PS1}/camera.svg`} alt="" fill className="object-contain" />
      </div>

      {/* ── Decorative: star bottom-left ── */}
      <div
        className="absolute left-0 bottom-[78px] w-[36px] h-[40px] pointer-events-none opacity-30"
        style={{ transform: "rotate(10deg)", filter: "drop-shadow(0 0 5px rgba(254,151,185,0.3))" }}
      >
        <Image src={`${PS1}/progressstar.svg`} alt="" fill className="object-contain" />
      </div>

      {/* ── Main content — pt-[72px] for fixed progress bar ── */}
      <div className="relative flex flex-col items-center px-6 pt-[72px] pb-[45px] w-full max-w-[512px] mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center gap-2 mb-10 text-center pt-10">
          <h1
            className="text-[36px] font-extrabold tracking-[-0.9px] text-[#faf0fd] leading-10"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            The Opening Scene
          </h1>
          <p
            className="text-[16px] text-[#b0a8b4] leading-6 max-w-[270px]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            Let&apos;s get your profile ready for the spotlight. First, tell us who you are!
          </p>
        </div>

        {/* Photo upload */}
        <div className="mb-12 flex justify-center">
          <div className="relative w-48 h-48 cursor-pointer" onClick={() => fileRef.current?.click()}>
            {/* Gradient ring */}
            <div
              className="w-full h-full rounded-full p-[6px]"
              style={{
                backgroundImage: "linear-gradient(45deg, #fe97b9, #d6beff, #fff9e4)",
                boxShadow: "0 0 20px rgba(254,151,185,0.2)",
              }}
            >
              {/* Inner circle */}
              <div className="relative w-full h-full rounded-full bg-[#1d1821] border-4 border-[#110d15] overflow-hidden">
                {photoUrl && (
                  <img src={photoUrl} alt="Profile" className="absolute inset-0 w-full h-full object-cover opacity-50" />
                )}
                {/* Upload overlay */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                  style={{ backdropFilter: "blur(1px)", background: "rgba(17,13,21,0.4)" }}
                >
                  <div className="relative w-[33px] h-[30px]">
                    <Image src={`${PS1}/upload.svg`} alt="" fill className="object-contain" />
                  </div>
                  <span
                    className="text-[10px] font-semibold tracking-[-0.5px] uppercase text-white"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                  >
                    Upload Photo
                  </span>
                </div>
              </div>
            </div>

            {/* Wand badge — bottom-right of circle */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotate: 12 }}
              animate={{ scale: 1, opacity: 1, rotate: 12 }}
              transition={{ delay: 0.3, duration: 0.4, ease: "backOut" }}
              className="absolute bottom-[-4px] right-0"
            >
              <div
                className="flex items-center justify-center w-12 h-12 rounded-full bg-[#e6dcf5] border-4 border-[#120d15]"
                style={{ boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)" }}
              >
                <div className="relative w-[21px] h-[21px]">
                  <Image src={`${PS1}/wand.svg`} alt="" fill className="object-contain" />
                </div>
              </div>
            </motion.div>
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </div>

        {/* Form fields */}
        <div className="flex flex-col gap-6 w-full">

          {/* Screen Name */}
          <div className="flex flex-col gap-2">
            <label
              className="text-[11px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] pl-1"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              Screen Name
            </label>
            <div
              className="flex items-center gap-4 px-6 py-4 rounded-[48px]"
              style={{ backdropFilter: "blur(10px)", background: "rgba(41,35,47,0.4)" }}
            >
              <div className="relative w-5 h-5 shrink-0">
                <Image src={`${PS1}/name.svg`} alt="" fill className="object-contain" />
              </div>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name..."
                className="flex-1 bg-transparent text-[18px] text-[#faf0fd] placeholder:text-[rgba(176,168,180,0.5)] outline-none min-w-0"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              />
            </div>
          </div>

          {/* Email Address */}
          <div className="flex flex-col gap-2">
            <label
              className="text-[11px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] pl-1"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              Email Address
            </label>
            <div
              className="flex items-center gap-4 px-6 py-4 rounded-[48px]"
              style={{ backdropFilter: "blur(10px)", background: "rgba(41,35,47,0.4)" }}
            >
              <div className="relative w-5 h-4 shrink-0">
                <Image src={`${PS1}/email.svg`} alt="" fill className="object-contain" />
              </div>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your Email..."
                className="flex-1 bg-transparent text-[18px] text-[#faf0fd] placeholder:text-[rgba(176,168,180,0.5)] outline-none min-w-0"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              />
            </div>
          </div>

          {/* Age Tier */}
          <div className="flex flex-col gap-2">
            <label
              className="text-[11px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] pl-1"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              Age Tier
            </label>
            <div className="flex gap-[6px] items-center h-[50px]">
              {AGE_TIERS.map(tier => {
                const active = selectedAge === tier;
                return (
                  <button
                    key={tier}
                    onClick={() => setSelectedAge(tier)}
                    className="px-5 py-[10px] rounded-full text-[14px] text-center transition-all duration-200"
                    style={{
                      fontFamily: "'Be Vietnam Pro', sans-serif",
                      ...(active ? {
                        backgroundImage: "linear-gradient(155deg, #fe97b9, #e582a4)",
                        color: "white",
                        fontWeight: 600,
                        boxShadow: "0 0 7.5px rgba(254,151,185,0.4)",
                        transform: "scale(1.05)",
                      } : {
                        background: "#231d28",
                        color: "#b0a8b4",
                        fontWeight: 500,
                      }),
                    }}
                  >
                    {tier}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Location */}
          <div className="flex flex-col gap-2">
            <label
              className="text-[11px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] pl-1"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              Current Location
            </label>
            <div
              className="flex items-center gap-4 px-6 py-4 rounded-[48px]"
              style={{ backdropFilter: "blur(10px)", background: "rgba(41,35,47,0.4)" }}
            >
              <div className="relative w-4 h-5 shrink-0">
                <Image src={`${PS1}/location.svg`} alt="" fill className="object-contain" />
              </div>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="e.g. Los Angeles, CA"
                className="flex-1 bg-transparent text-[18px] text-[#faf0fd] placeholder:text-[rgba(176,168,180,0.5)] outline-none min-w-0"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-4 w-full mt-12">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNext}
            className="w-full py-5 rounded-[48px] flex items-center justify-center gap-3"
            style={{
              backgroundImage: "linear-gradient(169deg, #fe97b9, #e582a4)",
              boxShadow: "0 20px 20px rgba(254,151,185,0.3)",
            }}
          >
            <span
              className="text-[20px] font-extrabold text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Next Act
            </span>
            <div className="relative w-[19px] h-4 shrink-0">
              <Image src={`${PS1}/arrow.svg`} alt="" fill className="object-contain" />
            </div>
          </motion.button>
          <button
            onClick={onSkip}
            className="py-4 text-[16px] text-[#b0a8b4] text-center hover:text-[#faf0fd] transition-colors"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            Fill this out later
          </button>
        </div>

        {/* Film strip footer */}
        <div className="flex gap-4 w-full mt-16 opacity-20 pointer-events-none">
          <div className="flex-1 h-32 rounded-[32px] bg-[#29232f]" />
          <div className="flex-1 h-32 rounded-[32px] bg-[#29232f]" />
        </div>
      </div>
    </div>
  );
}
