"use client";

import { motion } from "motion/react";
import Image from "next/image";

// Host avatar from Figma (expires ~7 days)
const HOST_AVATAR = "https://www.figma.com/api/mcp/asset/2a82f7da-debe-4cb7-82cf-d815fcf1e975.png";
// Map image from Figma (expires ~7 days)
const MAP_IMAGE = "https://www.figma.com/api/mcp/asset/bdec8e4e-56be-459e-aceb-d72e2fd9149f.png";

export interface PostCard {
  id: number;
  title: string;
  rating: number;
  date: string;
  location: string;
  host: string;
  type: string;
  poster: string;
  avatar: string;
}

interface PostDetailsPageProps {
  card: PostCard;
  onBack: () => void;
  onJoin?: () => void;
}

export default function PostDetailsPage({ card, onBack, onJoin }: PostDetailsPageProps) {
  return (
    <div className="relative w-full min-h-screen bg-[#110d15]">

      {/* ── Navigation Header ── */}
      <div className="relative z-20 flex items-center gap-[79px] pl-6 pr-[132px] py-4 bg-[#110d15]">
        <button
          onClick={onBack}
          className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/10 transition-colors"
        >
          <Image src="/assets/signin/backarrow.svg" alt="Back" width={16} height={16} className="object-contain" />
        </button>
        <span
          className="text-[24px] font-bold italic tracking-[-0.6px] text-[#fe97b9] capitalize"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Details
        </span>
      </div>

      {/* ── Scrollable content ── */}
      <div className="overflow-y-auto pb-[128px]">

        {/* ── Hero Header ── */}
        <div className="relative h-[530px] w-full overflow-hidden -mb-4">
          {/* Movie poster */}
          <img
            src={card.poster}
            alt={card.title}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Gradient fade */}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, #110d15 0%, rgba(17,13,21,0) 50%)" }}
          />

          {/* Floating heart — top-right */}
          <div
            className="absolute right-7 top-[92px] pointer-events-none"
            style={{ transform: "rotate(12deg)", filter: "drop-shadow(0 10px 7.5px rgba(254,151,185,0.3))" }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 48, color: "#fe97b9", fontVariationSettings: "'FILL' 1" }}>
              favorite
            </span>
          </div>

          {/* Floating videocam — left side */}
          <div
            className="absolute left-5 bottom-[125px] pointer-events-none"
            style={{ transform: "rotate(-6deg)", filter: "drop-shadow(0 10px 7.5px rgba(254,151,185,0.3))" }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 60, color: "#fff9e4", opacity: 0.8 }}>
              videocam
            </span>
          </div>

          {/* Glass overlay — bottom info panel */}
          <div
            className="absolute bottom-8 left-6 right-6 rounded-[48px] flex flex-col gap-2 p-[25px]"
            style={{
              backdropFilter: "blur(12px)",
              background: "rgba(41,35,47,0.4)",
              border: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            {/* Genre tags */}
            <div className="flex gap-2">
              <span
                className="px-3 py-[4px] rounded-full text-[12px] font-semibold tracking-[1.2px] uppercase text-[#fe97b9]"
                style={{ background: "rgba(254,151,185,0.2)", fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                Sci-Fi Epic
              </span>
              <span
                className="px-3 py-[4px] rounded-full text-[12px] font-semibold tracking-[1.2px] uppercase text-[#fff9e4]"
                style={{ background: "rgba(255,249,228,0.2)", fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                4K Experience
              </span>
            </div>

            {/* Title */}
            <h1
              className="text-[36px] font-extrabold text-white pt-1"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {card.title}
            </h1>

            {/* Rating · Duration · Trailer */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Image src="/assets/HomeSwipeFeed/star.svg" alt="★" width={13} height={13} className="object-contain" />
                <span className="text-[14px] font-semibold text-[#d6beff]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                  {card.rating}/5.0
                </span>
              </div>
              <div className="w-1 h-1 rounded-full bg-[#4b464f]" />
              <span className="text-[14px] text-[#d6beff]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>2h 45m</span>
              <div className="w-1 h-1 rounded-full bg-[#4b464f]" />
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined" style={{ fontSize: 14, color: "#d6beff" }}>play_circle</span>
                <span className="text-[14px] text-[#d6beff]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Trailer</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Content Sections ── */}
        <div className="flex flex-col gap-8 px-6 mt-6">

          {/* The Host */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[20px] font-bold text-[#ddc8ff]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>The Host</h2>
              <span className="text-[12px] font-medium tracking-[-0.6px] uppercase text-[#fff9e4]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Verified Buddy</span>
            </div>
            <div
              className="flex gap-4 items-start px-3 py-6 rounded-[32px] bg-[#1d1821]"
              style={{ boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}
            >
              {/* Host avatar */}
              <div className="relative shrink-0">
                <div className="w-16 h-16 rounded-[6px] overflow-hidden border-2 border-[#fe97b9]">
                  <img src={HOST_AVATAR} alt="Elena Vance" className="w-full h-full object-cover" />
                </div>
                {/* Verified tick */}
                <div className="absolute -bottom-2 -right-2 w-[26px] h-[26px] rounded-full bg-[#fe97b9] flex items-center justify-center">
                  <Image src="/assets/ProfileStep2/tick.svg" alt="✓" width={10} height={10} className="object-contain" />
                </div>
              </div>
              {/* Host info */}
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <p className="text-[18px] font-bold text-white leading-7"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Elena Vance</p>
                <p className="text-[14px] text-[#b0a8b4] leading-[22.75px]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                  Huge fan of immersive sci-fi and retro-futurism. Looking for someone who enjoys discussing plot twists over popcorn!
                </p>
              </div>
            </div>
          </div>

          {/* The Movie Plan */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[20px] font-bold text-[#ddc8ff]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>The Movie Plan</h2>

            {/* Date + Time row */}
            <div className="flex gap-4">
              {/* Date card */}
              <div
                className="flex-1 bg-[#231d28] rounded-[32px] flex flex-col gap-5 pl-6 pr-5 py-5"
                style={{ borderLeft: "4px solid #fe97b9" }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 24, color: "#fe97b9" }}>calendar_today</span>
                <div>
                  <p className="text-[12px] font-semibold tracking-[1.2px] uppercase text-[#b0a8b4]"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Date</p>
                  <p className="text-[18px] font-bold text-white"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Fri, Oct 27</p>
                </div>
              </div>

              {/* Time card */}
              <div
                className="flex-1 bg-[#231d28] rounded-[32px] flex flex-col gap-5 pl-6 pr-5 py-5"
                style={{ borderLeft: "4px solid #d6beff" }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 24, color: "#d6beff" }}>schedule</span>
                <div>
                  <p className="text-[12px] font-semibold tracking-[1.2px] uppercase text-[#b0a8b4]"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Showtime</p>
                  <p className="text-[18px] font-bold text-white"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>08:30 PM</p>
                </div>
              </div>
            </div>

            {/* Venue + Map card */}
            <div className="bg-[#231d28] rounded-[32px] overflow-hidden">
              {/* Venue header */}
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="text-[12px] font-semibold tracking-[1.2px] uppercase text-[#b0a8b4]"
                    style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Venue</p>
                  <p className="text-[18px] font-bold text-white"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{card.location}</p>
                </div>
                <span className="material-symbols-outlined" style={{ fontSize: 24, color: "#d6beff" }}>theaters</span>
              </div>
              {/* Map image */}
              <div className="relative h-32 w-full overflow-hidden">
                <img src={MAP_IMAGE} alt="Map" className="absolute inset-0 w-full h-full object-cover opacity-60" />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, #231d28 0%, transparent 100%)" }}
                />
                {/* Pink pin marker */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44px] h-[44px] rounded-full bg-[#fe97b9] flex items-center justify-center"
                  style={{ boxShadow: "0 0 10px rgba(254,151,185,0.6)" }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: 20, color: "white", fontVariationSettings: "'FILL' 1" }}>location_on</span>
                </div>
              </div>
            </div>
          </div>

          {/* Group info */}
          <div
            className="flex items-center justify-between px-[18px] py-6 rounded-[48px]"
            style={{ background: "rgba(80,61,115,0.2)" }}
          >
            <div className="flex items-center gap-2">
              {/* Person circle */}
              <div className="w-12 h-12 rounded-full bg-[#29232f] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#d6beff" }}>person</span>
              </div>
              {/* Plus circle */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 -ml-4"
                style={{ background: "rgba(254,151,185,0.2)" }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 14, color: "#fe97b9" }}>add</span>
              </div>
              <div className="ml-1">
                <p className="text-[16px] font-semibold text-white"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Small Group</p>
                <p className="text-[12px] text-[#dcc7ff]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>1 Spot left • 2 Joined</p>
              </div>
            </div>
            <span className="text-[12px] font-semibold text-[#d6beff] uppercase tracking-[1px]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{card.type}</span>
          </div>
        </div>
      </div>

      {/* ── Fixed bottom CTA ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30 px-6 pb-6 pt-8"
        style={{ background: "linear-gradient(to bottom, rgba(17,13,21,0) 0%, #110d15 40%)" }}
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onJoin}
          className="w-full py-5 rounded-[48px] flex items-center justify-center gap-3"
          style={{
            backgroundImage: "linear-gradient(169deg, #fe97b9 0%, #e582a4 100%)",
            boxShadow: "0 10px 20px rgba(254,151,185,0.4)",
          }}
        >
          <Image src="/assets/login/arrow.svg" alt="" width={19} height={16} className="object-contain" />
          <span
            className="text-[18px] font-extrabold text-white"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Send Join Request
          </span>
        </motion.button>
      </div>
    </div>
  );
}
