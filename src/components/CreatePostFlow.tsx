"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

// ── Asset paths ───────────────────────────────────────────────
const B  = "/assets/CreatePostBasics";
const V  = "/assets/CreatePostVenue";
const DT = "/assets/CreatePostDate&Time";
const ED = "/assets/CreatePostExtraDetails";

// ── Step metadata ─────────────────────────────────────────────
const STEPS = [
  { num: "01", title: "Movie Basics",       pct: 20 },
  { num: "02", title: "Where's the show?",  pct: 40 },
  { num: "03", title: "When's the magic?",  pct: 60 },
  { num: "04", title: "Extra Details",      pct: 80 },
  { num: "05", title: "The Grand Finale",   pct: 100 },
];

// ── Toggle ────────────────────────────────────────────────────
function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className="relative h-6 w-12 rounded-full transition-colors duration-200 shrink-0"
      style={{ background: on ? "#fe97b9" : "#29232f" }}
    >
      <div
        className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200"
        style={{ left: on ? "calc(100% - 20px)" : "4px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)" }}
      />
    </button>
  );
}

// ── Labeled input ─────────────────────────────────────────────
function LabeledInput({
  label, placeholder, value, onChange, iconSrc, iconW, iconH, type = "text",
}: {
  label: string; placeholder: string; value: string;
  onChange: (v: string) => void; iconSrc?: string; iconW?: number; iconH?: number; type?: string;
}) {
  return (
    <div className="relative w-full" style={{ height: 79 }}>
      <span
        className="absolute left-4 text-[10px] font-semibold tracking-[1px] uppercase text-[#fff9e4]"
        style={{ top: 7.5, fontFamily: "'Be Vietnam Pro', sans-serif" }}
      >{label}</span>
      <div className="absolute left-0 right-0 top-[23px] flex items-center bg-[#231d28] rounded-full overflow-hidden">
        {iconSrc && (
          <div className="absolute left-[19px] top-1/2 -translate-y-1/2" style={{ width: iconW, height: iconH }}>
            <Image src={iconSrc} alt="" fill className="object-contain" />
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent px-6 py-[18px] text-[16px] text-[#faf0fd] placeholder:text-[#4b464f] outline-none"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif", paddingLeft: iconSrc ? 48 : 24 }}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// STEP 1 — Movie Basics
// ─────────────────────────────────────────────────────────────
function Step1({ onNext }: { onNext: () => void }) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(4);
  const [trailerLink, setTrailerLink] = useState("");
  const [mediaType, setMediaType] = useState<"Movie" | "Series">("Movie");
  const [hours, setHours] = useState(1);
  const [minutes, setMinutes] = useState(60);
  const [groupType, setGroupType] = useState<"group" | "duo">("duo");
  const [squadSize, setSquadSize] = useState(4);
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-8 px-6 pb-32">
      {/* Heading */}
      <div>
        <h2 className="text-[36px] font-extrabold text-white leading-tight"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          What&apos;s the <span className="text-[#fe97b9] italic">Main Feature?</span>
        </h2>
        <p className="text-[#b0a8b4] text-[16px] mt-2"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          Tell us which cinematic masterpiece we&apos;re watching.
        </p>
      </div>

      {/* Movieicon decoration */}
      <div className="flex justify-center">
        <div className="relative w-[72px] h-[72px]">
          <Image src={`${B}/movieicon.svg`} alt="" fill className="object-contain" />
        </div>
      </div>

      {/* Movie title */}
      <div className="flex flex-col gap-2">
        <label className="text-[10px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] pl-1"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Movie Title</label>
        <div className="relative flex items-center bg-[#231d28] rounded-full">
          <input
            type="text" value={title} onChange={e => setTitle(e.target.value)}
            placeholder="Search or type movie name..."
            className="w-full px-6 py-[18px] bg-transparent text-[16px] text-[#faf0fd] placeholder:text-[#4b464f] outline-none"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          />
          <div className="absolute right-5 w-[18px] h-[18px]">
            <Image src={`${B}/Icon.svg`} alt="" fill className="object-contain" />
          </div>
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-4">
        <span className="text-[10px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] shrink-0"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Rating</span>
        <div className="flex gap-1">
          {[1,2,3,4,5].map(s => (
            <button key={s} onClick={() => setRating(s)}
              className="relative w-[22px] h-[22px]">
              <Image src={`${B}/ratingstar.svg`} alt="" fill className="object-contain"
                style={{ opacity: s <= rating ? 1 : 0.2 }} />
            </button>
          ))}
        </div>
        <span className="text-[14px] font-semibold text-[#fe97b9]"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{rating}.0</span>
      </div>

      {/* Trailer link */}
      <div className="flex flex-col gap-2">
        <label className="text-[10px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] pl-1"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Trailer Link</label>
        <input
          type="text" value={trailerLink} onChange={e => setTrailerLink(e.target.value)}
          placeholder="link"
          className="bg-[#231d28] rounded-full px-6 py-[18px] text-[16px] text-[#faf0fd] placeholder:text-[#4b464f] outline-none"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
        />
      </div>

      {/* Type selector */}
      <div className="flex flex-col gap-2">
        <label className="text-[10px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] pl-1"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Select</label>
        <div className="relative flex items-center bg-[#231d28] rounded-full px-6 py-5">
          <span className="flex-1 text-[18px] text-[#f2edf5] capitalize"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{mediaType}</span>
          <div className="relative w-[23px] h-[23px]" style={{ transform: "scaleY(-1)" }}>
            <Image src={`${B}/dropdwon.svg`} alt="" fill className="object-contain" />
          </div>
          <select
            className="absolute inset-0 opacity-0 cursor-pointer w-full"
            value={mediaType}
            onChange={e => setMediaType(e.target.value as "Movie" | "Series")}
          >
            <option value="Movie">Movie</option>
            <option value="Series">Series</option>
          </select>
        </div>
      </div>

      {/* Duration */}
      {mediaType === "Movie" ? (
        <div className="flex flex-col gap-4">
          {[
            { label: "Hours",   val: hours,   set: setHours   },
            { label: "Minutes", val: minutes, set: setMinutes },
          ].map(({ label, val, set }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] w-24"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{label}</span>
              <div className="flex items-center gap-4">
                <button onClick={() => set(Math.max(0, val - 1))}
                  className="relative w-7 h-7"><Image src={`${B}/minus.svg`} alt="-" fill className="object-contain" /></button>
                <span className="text-[20px] font-bold text-[#faf0fd] w-8 text-center"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{val}</span>
                <button onClick={() => set(val + 1)}
                  className="relative w-7 h-7"><Image src={`${B}/plus.svg`} alt="+" fill className="object-contain" /></button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {[
            { label: "Season",  val: 1 },
            { label: "Episode", val: 5 },
          ].map(({ label, val }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] w-24"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{label}</span>
              <div className="flex items-center gap-4">
                <button className="relative w-7 h-7"><Image src={`${B}/minus.svg`} alt="-" fill className="object-contain" /></button>
                <span className="text-[20px] font-bold text-[#faf0fd] w-8 text-center"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{val}</span>
                <button className="relative w-7 h-7"><Image src={`${B}/plus.svg`} alt="+" fill className="object-contain" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Movie poster upload */}
      <div className="flex flex-col gap-2">
        <label className="text-[10px] font-semibold tracking-[1.1px] uppercase text-[#fff9e4] pl-1"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Movie Poster</label>
        <button
          onClick={() => fileRef.current?.click()}
          className="relative w-full h-36 rounded-[32px] overflow-hidden flex flex-col items-center justify-center gap-2"
          style={{ background: "#231d28", border: "1px dashed rgba(176,168,180,0.3)" }}
        >
          {posterUrl ? (
            <img src={posterUrl} alt="poster" className="absolute inset-0 w-full h-full object-cover opacity-60" />
          ) : null}
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="relative w-8 h-8"><Image src={`${B}/upload.svg`} alt="" fill className="object-contain" /></div>
            <span className="text-[12px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              Click to upload poster or drag &amp; drop
            </span>
            <span className="text-[10px] text-[rgba(176,168,180,0.5)]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
              PNG, JPG up to 10MB
            </span>
          </div>
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden"
          onChange={e => { const f = e.target.files?.[0]; if (f) setPosterUrl(URL.createObjectURL(f)); }} />
      </div>

      {/* Group / Duo selector */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { key: "group", label: "Group Sesh", icon: `${B}/group.svg` },
          { key: "duo",   label: "DUO",        icon: `${B}/duo.svg`   },
        ].map(item => {
          const active = groupType === item.key;
          return (
            <button key={item.key} onClick={() => setGroupType(item.key as "group" | "duo")}
              className="flex flex-col items-center gap-2 py-5 rounded-[32px] transition-all duration-200"
              style={{
                backgroundImage: active ? "linear-gradient(155deg, #fe97b9, #e582a4)" : undefined,
                background: active ? undefined : "#231d28",
                boxShadow: active ? "0 0 7.5px rgba(254,151,185,0.4)" : "none",
                border: active ? "none" : "1px solid rgba(75,70,79,0.2)",
              }}>
              <div className="relative w-8 h-8"
                style={{ filter: active ? "brightness(0) invert(1)" : "none" }}>
                <Image src={item.icon} alt="" fill className="object-contain" />
              </div>
              <span className="text-[14px] font-bold"
                style={{
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  color: active ? "white" : "#b0a8b4",
                }}>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Squad size — only for Group */}
      {groupType === "group" && (
        <div className="flex flex-col items-center gap-2 py-5 bg-[#231d28] rounded-[32px]">
          <span className="text-[12px] font-semibold text-[#b0a8b4] uppercase tracking-[1.1px]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Squad Size</span>
          <div className="flex items-center gap-6">
            <button onClick={() => setSquadSize(Math.max(2, squadSize - 1))}
              className="relative w-7 h-7"><Image src={`${B}/minus.svg`} alt="-" fill className="object-contain" /></button>
            <div className="text-center">
              <span className="text-[36px] font-bold text-[#faf0fd]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{String(squadSize).padStart(2, "0")}</span>
              <p className="text-[10px] text-[#b0a8b4] tracking-[1px] uppercase"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Buddies</p>
            </div>
            <button onClick={() => setSquadSize(squadSize + 1)}
              className="relative w-7 h-7"><Image src={`${B}/plus.svg`} alt="+" fill className="object-contain" /></button>
          </div>
          <span className="text-[11px] text-[rgba(176,168,180,0.6)] italic"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Include yourself in the total count</span>
        </div>
      )}

      {/* CTAs */}
      <div className="flex flex-col gap-4 pt-4">
        <button className="w-full py-5 rounded-full bg-[#29232f] text-[16px] font-semibold text-[#faf0fd] text-center"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Save Draft</button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="w-full py-5 rounded-full flex items-center justify-center gap-2"
          style={{ backgroundImage: "linear-gradient(169deg, #fe97b9, #e582a4)", boxShadow: "0 10px 20px rgba(254,151,185,0.3)" }}>
          <span className="text-[18px] font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Next Step</span>
          <div className="relative w-[19px] h-4 shrink-0"><Image src={`${B}/arrow.svg`} alt="" fill className="object-contain" /></div>
        </motion.button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// STEP 2 — Venue
// ─────────────────────────────────────────────────────────────
const PLATFORMS = ["Netflix", "Disney+", "HBO Max", "Crunchyroll", "Prime", "Apple TV+"];

function Step2({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [venueType, setVenueType] = useState("Theater Screening");
  const [city, setCity] = useState("");
  const [venue, setVenue] = useState("");
  const [address, setAddress] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("Netflix");
  const [homeStreaming, setHomeStreaming] = useState(false);
  const [homeCity, setHomeCity] = useState("");
  const [homeAddress, setHomeAddress] = useState("");
  const [studentSession, setStudentSession] = useState(false);

  const VENUE_TYPES = ["Theater Screening", "Online Platform", "Home Streaming"];

  return (
    <div className="flex flex-col gap-8 px-6 pb-32">
      {/* Ambient blobs */}
      <div className="absolute left-[-80px] w-64 h-64 rounded-full pointer-events-none"
        style={{ top: 310, background: "rgba(254,151,185,0.1)", filter: "blur(50px)" }} />

      {/* Venue type dropdown */}
      <div className="relative flex items-center bg-[#231d28] rounded-[25px] px-6 py-5">
        <span className="flex-1 text-[18px] text-[#f2edf5] capitalize"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{venueType}</span>
        <div className="relative w-[23px] h-[23px]" style={{ transform: "scaleY(-1)" }}>
          <Image src={`${V}/dropdwon.svg`} alt="" fill className="object-contain" />
        </div>
        <select className="absolute inset-0 opacity-0 cursor-pointer w-full"
          value={venueType} onChange={e => setVenueType(e.target.value)}>
          {VENUE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {/* Theater Section */}
      <div className="rounded-[48px] p-8 flex flex-col gap-6"
        style={{ backdropFilter: "blur(10px)", background: "rgba(41,35,47,0.4)" }}>
        <div className="flex items-center gap-3">
          <div className="relative w-[27.5px] h-[25px] shrink-0">
            <Image src={`${V}/theater.svg`} alt="" fill className="object-contain" />
          </div>
          <h3 className="text-[20px] font-bold text-[#faf0fd]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Theater Screening</h3>
        </div>
        <LabeledInput label="City" placeholder="e.g. Los Angeles" value={city} onChange={setCity} />
        <div className="relative" style={{ height: 79 }}>
          <span className="absolute left-4 text-[10px] font-semibold tracking-[1px] uppercase text-[#fff9e4]"
            style={{ top: 7.5, fontFamily: "'Be Vietnam Pro', sans-serif" }}>Venue Name</span>
          <div className="absolute left-0 right-0 top-[23px]">
            <div className="relative flex items-center bg-[#231d28] rounded-full">
              <div className="absolute left-[19px] top-[19px] w-[18px] h-[18px]">
                <Image src={`${V}/search.svg`} alt="" fill className="object-contain" />
              </div>
              <input type="text" value={venue} onChange={e => setVenue(e.target.value)}
                placeholder="Search theaters..."
                className="w-full pl-12 pr-6 py-[18px] bg-transparent text-[16px] text-[#faf0fd] placeholder:text-[#4b464f] outline-none"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }} />
            </div>
          </div>
        </div>
        <LabeledInput label="Full Address" placeholder="123 Cinema Blvd, Hollywood, CA" value={address} onChange={setAddress} />
      </div>

      {/* Online Platforms */}
      <div className="rounded-[48px] p-8 flex flex-col gap-6"
        style={{ backdropFilter: "blur(10px)", background: "rgba(41,35,47,0.4)" }}>
        <div className="flex items-center gap-3">
          <div className="relative w-[25px] h-[20px] shrink-0">
            <Image src={`${V}/pc&mobile.svg`} alt="" fill className="object-contain" />
          </div>
          <h3 className="text-[20px] font-bold text-[#faf0fd]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Online Platform</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map(p => {
            const active = selectedPlatform === p;
            return (
              <button key={p} onClick={() => setSelectedPlatform(p)}
                className="flex items-center gap-2 px-[22px] py-[14px] rounded-full transition-all duration-200"
                style={{
                  background: active ? "rgba(41,35,47,0.9)" : "#231d28",
                  border: active ? "2px solid #d6beff" : "2px solid transparent",
                  boxShadow: active ? "0 0 8px rgba(214,190,255,0.2)" : "none",
                }}>
                <div className="w-2 h-2 rounded-full transition-colors"
                  style={{ background: active ? "#d6beff" : "#4b464f" }} />
                <span className="text-[14px] font-medium transition-colors"
                  style={{
                    fontFamily: "'Be Vietnam Pro', sans-serif",
                    color: active ? "#d6beff" : "#faf0fd",
                    fontWeight: active ? 600 : 400,
                  }}>{p}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Home Streaming */}
      <div className="rounded-[48px] p-8 flex flex-col gap-6"
        style={{ backdropFilter: "blur(10px)", background: "rgba(41,35,47,0.4)" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-[17.6px] h-[19.8px] shrink-0">
              <Image src={`${V}/home.svg`} alt="" fill className="object-contain" />
            </div>
            <h3 className="text-[20px] font-bold text-[#faf0fd]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Home Streaming</h3>
          </div>
          <Toggle on={homeStreaming} onChange={setHomeStreaming} />
        </div>
        {homeStreaming && (
          <div className="flex flex-col gap-4">
            <LabeledInput label="City" placeholder="e.g. Los Angeles" value={homeCity} onChange={setHomeCity} />
            <LabeledInput label="Full Address" placeholder="123 Cinema Blvd, Hollywood, CA" value={homeAddress} onChange={setHomeAddress} />
          </div>
        )}
      </div>

      {/* Student Session card */}
      <div className="relative overflow-hidden rounded-[48px] p-6 flex flex-col gap-4 opacity-80"
        style={{ backgroundImage: "linear-gradient(158deg, #e582a4 0%, #fe97b9 100%)", boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}>
        <div className="absolute right-8 top-4 opacity-20 pointer-events-none">
          <span className="material-symbols-outlined" style={{ fontSize: 128, color: "white", transform: "rotate(12deg)", display: "block" }}>school</span>
        </div>
        <div>
          <h3 className="text-[18px] font-extrabold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Student Session?</h3>
          <p className="text-[12px] text-[rgba(255,255,255,0.8)] mt-1" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            Apply for student discount buddylist.
          </p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold text-white" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>ACTIVATE</span>
          <div
            className="relative h-6 w-10 rounded-full flex items-center"
            style={{ backdropFilter: "blur(6px)", background: "rgba(255,255,255,0.2)", paddingLeft: studentSession ? 20 : 4, paddingRight: studentSession ? 4 : 20 }}>
            <button onClick={() => setStudentSession(!studentSession)}
              className="w-4 h-4 rounded-full bg-white transition-all" />
          </div>
        </div>
      </div>

      {/* Map preview */}
      <div className="relative h-48 w-full rounded-[48px] overflow-hidden">
        <div className="absolute inset-0 opacity-50" style={{ background: "linear-gradient(135deg, #1a0f2e 0%, #110d15 50%, #1e0b1a 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #110d15 0%, transparent 60%)" }} />
        <div className="absolute left-7 bottom-7 flex items-center gap-2">
          <div className="relative w-4 h-5">
            <Image src={`${V}/location.svg`} alt="" fill className="object-contain" />
          </div>
          <span className="text-[14px] font-semibold text-white" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
            Live Preview: {address || "Hollywood Blvd Cinema"}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 pt-2">
        <button onClick={onBack}
          className="w-full py-4 rounded-full bg-[#29232f] text-[16px] font-semibold text-[#faf0fd] text-center"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Go Back</button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="w-full py-5 rounded-full flex items-center justify-center gap-2"
          style={{ backgroundImage: "linear-gradient(170deg, #fe97b9, #e582a4)", boxShadow: "0 10px 15px rgba(254,151,185,0.4)" }}>
          <span className="text-[18px] font-semibold text-white" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Continue</span>
          <div className="relative w-[19px] h-4 shrink-0"><Image src={`${V}/arrow.svg`} alt="" fill className="object-contain" /></div>
        </motion.button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// STEP 3 — Date & Time
// ─────────────────────────────────────────────────────────────
const DAY_NAMES  = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
const MONTH_NAMES = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];

function buildDates(count = 10) {
  const today = new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return { day: DAY_NAMES[d.getDay()], num: d.getDate(), month: MONTH_NAMES[d.getMonth()] };
  });
}

const TIMES = ["18:30", "19:45", "21:15", "22:00", "23:30", "00:15"];

// ── Mini calendar modal ───────────────────────────────────────
const WEEK_DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"];

function CalendarModal({
  onSelect,
  onClose,
}: { onSelect: (d: { day: string; num: number; month: string }) => void; onClose: () => void }) {
  const today = new Date();
  const [viewYear,  setViewYear]  = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const handleDay = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    onSelect({ day: DAY_NAMES[d.getDay()], num: day, month: MONTH_NAMES[viewMonth] });
  };

  const isToday = (day: number) =>
    day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="absolute left-0 right-0 z-50 rounded-[32px] p-5 flex flex-col gap-4"
      style={{
        top: "calc(100% + 8px)",
        background: "#1d1821",
        border: "1px solid rgba(75,70,79,0.2)",
        boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
      }}
    >
      {/* Month navigation */}
      <div className="flex items-center justify-between">
        <button onClick={prevMonth}
          className="w-8 h-8 rounded-full bg-[#29232f] flex items-center justify-center">
          <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#d6beff" }}>chevron_left</span>
        </button>
        <span className="text-[16px] font-bold text-[#faf0fd]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <button onClick={nextMonth}
          className="w-8 h-8 rounded-full bg-[#29232f] flex items-center justify-center">
          <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#d6beff" }}>chevron_right</span>
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1">
        {WEEK_DAYS.map(d => (
          <div key={d} className="flex items-center justify-center h-8">
            <span className="text-[11px] font-semibold text-[#b0a8b4]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{d}</span>
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Empty cells for first week offset */}
        {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
        {/* Day cells */}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
          const past = new Date(viewYear, viewMonth, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
          return (
            <button
              key={day}
              disabled={past}
              onClick={() => { handleDay(day); onClose(); }}
              className="flex items-center justify-center h-9 rounded-full transition-all"
              style={{
                background: isToday(day) ? "linear-gradient(127deg, #fe97b9, #e582a4)" : "transparent",
                color: past ? "rgba(176,168,180,0.3)" : isToday(day) ? "white" : "#faf0fd",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: 14,
                fontWeight: isToday(day) ? 700 : 400,
                cursor: past ? "not-allowed" : "pointer",
              }}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Close */}
      <button onClick={onClose}
        className="text-[12px] text-[#b0a8b4] text-center"
        style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
        Cancel
      </button>
    </motion.div>
  );
}

// How many cards to show before and after the selected date
const DATES_BEFORE = 3;
const DATES_AFTER  = 6;
const SEL_IDX      = DATES_BEFORE; // selected card sits at index 3

/** Build 10 sequential dates centered on a given Date object */
function buildAroundDate(center: Date): { day: string; num: number; month: string }[] {
  return Array.from({ length: DATES_BEFORE + 1 + DATES_AFTER }, (_, i) => {
    const d = new Date(center);
    d.setDate(center.getDate() + (i - DATES_BEFORE));
    return { day: DAY_NAMES[d.getDay()], num: d.getDate(), month: MONTH_NAMES[d.getMonth()] };
  });
}

function Step3({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [dates, setDates] = useState(() => buildDates(10));
  const [selectedDate, setSelectedDate] = useState(1);
  const [selectedTime, setSelectedTime] = useState("21:15");
  const [calOpen, setCalOpen] = useState(false);

  const handleCalendarSelect = (entry: { day: string; num: number; month: string }) => {
    // Reconstruct a real Date from the calendar entry
    const monthIdx = MONTH_NAMES.indexOf(entry.month);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let picked = new Date(today.getFullYear(), monthIdx, entry.num);
    // If the date is in the past for this year, assume next year
    if (picked < today) picked = new Date(today.getFullYear() + 1, monthIdx, entry.num);

    // Rebuild the strip centered on the picked date and select it at SEL_IDX
    setDates(buildAroundDate(picked));
    setSelectedDate(SEL_IDX);
  };

  return (
    <div className="flex flex-col gap-8 px-6 pb-32">
      <div className="absolute left-[-80px] w-64 h-64 rounded-full pointer-events-none opacity-5"
        style={{ top: 240, background: "rgba(254,151,185,1)", filter: "blur(50px)" }} />

      {/* Date picker */}
      <div className="flex flex-col gap-4">
        {/* Label row — original Figma style, calendar icon at right */}
        <div className="relative flex items-center justify-between px-2">
          <span className="text-[16px] font-semibold text-[#b0a8b4]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Pick a Date</span>
          {/* Calendar open button */}
          <button
            onClick={() => setCalOpen(v => !v)}
            className="flex items-center justify-center w-8 h-8 rounded-full transition-colors"
            style={{ background: calOpen ? "rgba(254,151,185,0.15)" : "transparent" }}
            title="Open full calendar"
          >
            <div className="relative w-[16px] h-[16px]">
              <Image src="/assets/MyPosts/calender.svg" alt="Calendar" fill className="object-contain"
                style={{ filter: "brightness(0) saturate(100%) invert(67%) sepia(34%) saturate(400%) hue-rotate(290deg) brightness(105%)" }} />
            </div>
          </button>

          {/* Calendar dropdown */}
          <AnimatePresence>
            {calOpen && (
              <CalendarModal
                onSelect={handleCalendarSelect}
                onClose={() => setCalOpen(false)}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Date card strip — design unchanged from Figma */}
        <div className="flex gap-4 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {dates.map((d, i) => {
            const active = selectedDate === i;
            return (
              <button key={i} onClick={() => setSelectedDate(i)}
                className="relative flex flex-col items-center justify-center rounded-[48px] shrink-0 transition-all"
                style={{
                  width: active ? 77 : 71,
                  height: active ? 104 : 100,
                  backgroundImage: active ? "linear-gradient(127deg, #fe97b9, #e582a4)" : undefined,
                  background: active ? undefined : "#1d1821",
                  boxShadow: active ? "0 0 12.5px rgba(254,151,185,0.4)" : undefined,
                  transform: active ? "scale(1.05)" : "none",
                }}>
                <span className="text-[12px]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif",
                  color: active ? "rgba(255,255,255,0.8)" : "#b0a8b4" }}>{d.day}</span>
                <span className="font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif",
                  color: active ? "white" : "#faf0fd", fontSize: active ? 30 : 24 }}>{d.num}</span>
                <span className="text-[10px] font-semibold" style={{ fontFamily: "'Be Vietnam Pro', sans-serif",
                  color: active ? "white" : "#fff9e4" }}>{d.month}</span>
                {/* Star badge — inside the card, bottom-right corner */}
                {active && (
                  <div className="absolute bottom-[8px] right-[8px] w-[20px] h-[20px]">
                    <Image src={`${DT}/star.svg`} alt="" fill className="object-contain" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time picker */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3 px-2">
          <span className="text-[16px] font-semibold text-[#b0a8b4]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Select Showroom Time</span>
          <div className="flex-1 h-px bg-[rgba(75,70,79,0.3)]" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {TIMES.map(t => {
            const active = selectedTime === t;
            const midnight = t === "00:15";
            return (
              <button key={t} onClick={() => setSelectedTime(t)}
                className="py-[18px] rounded-[32px] text-[16px] font-medium transition-all"
                style={{
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  background: midnight ? "black" : "#1d1821",
                  border: active ? "2px solid rgba(214,190,255,0.5)" : "none",
                  boxShadow: active ? "0 0 7.5px rgba(214,190,255,0.2)" : "none",
                  color: active ? "#d6beff" : midnight ? "rgba(176,168,180,0.4)" : "#faf0fd",
                }}>
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Moon sticker card */}
      <div className="relative bg-[#302936] rounded-[32px] px-6 py-7 flex flex-col items-center gap-4 overflow-hidden"
        style={{ boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}>
        <div className="absolute bottom-[-16px] right-[-16px] w-20 h-20 rounded-full opacity-10 pointer-events-none"
          style={{ background: "rgba(254,151,185,1)", filter: "blur(20px)" }} />
        <div className="absolute top-[-16px] left-[-16px] w-20 h-20 rounded-full opacity-10 pointer-events-none"
          style={{ background: "rgba(214,190,255,1)", filter: "blur(20px)" }} />
        <div className="relative w-12 h-12" style={{ transform: "rotate(-12deg)", filter: "drop-shadow(0 10px 7.5px rgba(0,0,0,0.4))" }}>
          <Image src={`${DT}/moon.svg`} alt="" fill className="object-contain" />
        </div>
        <p className="text-[14px] italic text-[#d6beff] text-center leading-5"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          &ldquo;Late night screenings are always better with friends!&rdquo;
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button onClick={onBack}
          className="flex-1 py-[18px] rounded-[48px] bg-[#1d1821] text-[16px] font-semibold text-[#faf0fd] text-center"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Previous</button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="flex-[2] py-4 rounded-[48px] flex items-center justify-center gap-2"
          style={{ backgroundImage: "linear-gradient(163deg, #fe97b9, #e582a4)", boxShadow: "0 10px 12.5px rgba(254,151,185,0.3)" }}>
          <span className="text-[18px] font-extrabold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Continue</span>
          <div className="relative w-[19px] h-4 shrink-0"><Image src={`${DT}/arrow.svg`} alt="" fill className="object-contain" /></div>
        </motion.button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// STEP 4 — Extra Details
// ─────────────────────────────────────────────────────────────
const VIBES = [
  { key: "chill",    label: "Chill",       icon: `${ED}/moon.svg`,    iconW: 15, iconH: 20 },
  { key: "energy",   label: "High Energy", icon: `${ED}/bolt.svg`,    iconW: 16, iconH: 20 },
  { key: "talkative",label: "Talkative",   icon: `${ED}/message.svg`, iconW: 20, iconH: 20 },
];

function Step4({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [note, setNote] = useState("");
  const [vibe, setVibe] = useState("energy");
  const [mutualsOnly, setMutualsOnly] = useState(false);
  const [preBooked, setPreBooked] = useState(true);

  return (
    <div className="flex flex-col gap-8 px-4 pb-32">
      {/* Decorative star */}
      <div className="absolute left-[-29px] top-[50px] w-[106px] h-[101px] pointer-events-none">
        <Image src="/assets/HomeSwipeFeed/star.svg" alt="" fill className="object-contain opacity-20" />
      </div>

      {/* Private note */}
      <div className="bg-[#1d1821] rounded-[48px] p-6 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="relative w-[18px] h-[18px]">
            <Image src={`${ED}/notes.svg`} alt="" fill className="object-contain" />
          </div>
          <h3 className="text-[18px] font-bold text-[#faf0fd]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Private Note to Buddies</h3>
        </div>
        <textarea
          value={note} onChange={e => setNote(e.target.value)}
          placeholder={"Tell them a bit more... what snack are you craving?\nWhich row do you prefer? Keep it fun! ✨"}
          rows={4}
          className="w-full bg-[#231d28] rounded-[32px] p-5 text-[16px] text-[#faf0fd] placeholder:text-[rgba(176,168,180,0.5)] outline-none resize-none leading-6"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
        />
      </div>

      {/* Screening Vibe */}
      <div className="bg-[#1d1821] rounded-[48px] p-6 flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <div className="relative w-5 h-5">
            <Image src={`${ED}/smile.svg`} alt="" fill className="object-contain" />
          </div>
          <h3 className="text-[18px] font-bold text-[#faf0fd]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Screening Vibe</h3>
        </div>
        <div className="flex flex-col gap-4">
          {VIBES.map(v => {
            const active = vibe === v.key;
            return (
              <button key={v.key} onClick={() => setVibe(v.key)}
                className="flex items-center gap-3 px-6 py-3 rounded-full transition-all self-start"
                style={{
                  background: active ? undefined : "#231d28",
                  backgroundImage: active ? "linear-gradient(164deg, #fe97b9, #e582a4)" : undefined,
                  boxShadow: active ? "0 0 10px rgba(254,151,185,0.3)" : "none",
                  border: active ? "none" : "1px solid transparent",
                }}>
                <div className="relative shrink-0" style={{ width: v.iconW, height: v.iconH }}>
                  <Image src={v.icon} alt="" fill className="object-contain" />
                </div>
                <span className="text-[16px] font-bold" style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: active ? "white" : "#faf0fd" }}>
                  {v.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Safety & Comfort */}
      <div className="bg-[#16121a] rounded-[48px] p-6 flex flex-col gap-5"
        style={{ border: "1px solid rgba(75,70,79,0.1)" }}>
        <div className="flex items-center gap-3">
          <div className="relative w-4 h-5 shrink-0">
            <Image src={`${ED}/safety.svg`} alt="" fill className="object-contain" />
          </div>
          <h3 className="text-[18px] font-bold text-[#faf0fd]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Safety &amp; Comfort</h3>
        </div>
        <div className="flex flex-col gap-3">
          {[
            { label: "Mutuals Only", sub: null, icon: `${ED}/duo.svg`, iconW: 22, iconH: 16, val: mutualsOnly, set: setMutualsOnly, color: "#faf0fd" },
            { label: "Pre-booked Seats", sub: null, icon: `${ED}/seat.svg`, iconW: 22, iconH: 18, val: preBooked, set: setPreBooked, color: "#fe97b9" },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between p-4 rounded-[32px] bg-[#1d1821]">
              <div className="flex items-center gap-3">
                <div className="relative shrink-0" style={{ width: item.iconW, height: item.iconH }}>
                  <Image src={item.icon} alt="" fill className="object-contain" />
                </div>
                <span className="text-[16px]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: item.color }}>{item.label}</span>
              </div>
              <Toggle on={item.val} onChange={item.set} />
            </div>
          ))}
        </div>
      </div>

      {/* Heart decoration */}
      <div className="absolute left-[-27px] w-[49px] h-[47px] pointer-events-none"
        style={{ bottom: 172, transform: "rotate(-6deg)" }}>
        <Image src={`${ED}/heart.svg`} alt="" fill className="object-contain" />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 px-2">
        <button onClick={onBack}
          className="px-8 py-5 rounded-[48px] bg-[#29232f] text-[16px] font-bold text-[#faf0fd] text-center"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Back</button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="flex-1 ml-3 h-16 rounded-[48px] flex items-center justify-center gap-2"
          style={{ backgroundImage: "linear-gradient(162deg, #fe97b9, #e582a4)", boxShadow: "0 20px 20px rgba(254,151,185,0.4)" }}>
          <span className="text-[18px] font-extrabold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Review Post</span>
          <div className="relative w-[19px] h-4 shrink-0"><Image src={`${ED}/arrow.svg`} alt="" fill className="object-contain" /></div>
        </motion.button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// STEP 5 — Review & Publish
// ─────────────────────────────────────────────────────────────
// Preview poster from Figma (expires ~7 days)
const PREVIEW_IMG = "https://www.figma.com/api/mcp/asset/e8cd08ac-3992-4e57-a3e0-5744c5a78dae.png";
const AVT1 = "https://www.figma.com/api/mcp/asset/a7f219b3-4861-4fd3-87c1-718599f71092.png";
const AVT2 = "https://www.figma.com/api/mcp/asset/009d9476-5e63-4298-99d6-02500df8c4c6.png";

function Step5({ onPublish, onBack }: { onPublish: () => void; onBack: () => void }) {
  return (
    <div className="flex flex-col gap-8 px-6 pb-8">
      {/* Celebration header */}
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className="text-[36px] font-extrabold tracking-[-1.8px] text-[#faf0fd]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Ready for Premiere?</h2>
        <p className="text-[18px] text-[#b0a8b4] leading-7"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
          Your cinematic masterpiece is ready to go live.
        </p>
      </div>

      {/* Preview card */}
      <div className="relative w-full rounded-[48px] overflow-hidden"
        style={{ border: "1px solid rgba(75,70,79,0.1)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)" }}>
        {/* Glowing border */}
        <div className="absolute inset-[-4px] rounded-[52px] opacity-25 blur-[4px]"
          style={{ backgroundImage: "linear-gradient(to right, rgba(254,151,185,0.2), rgba(214,190,255,0.2))" }} />

        {/* Movie banner */}
        <div className="relative h-48 overflow-hidden">
          <img src={PREVIEW_IMG} alt="preview" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #110d15 0%, transparent 50%)" }} />
          <div className="absolute bottom-12 left-6 px-3 py-1 rounded-full bg-[#fe97b9]">
            <span className="text-[12px] font-bold tracking-[1.2px] uppercase text-[#621837]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Featured Plan</span>
          </div>
          <h3 className="absolute bottom-6 left-6 text-[24px] font-extrabold tracking-[-0.6px] text-[#faf0fd]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Interstellar Night &amp; Chill</h3>
        </div>

        {/* Card content */}
        <div className="bg-[#110d15] p-6 flex flex-col gap-4">
          {/* Buddies row */}
          <div className="flex items-center gap-3">
            <div className="flex">
              {[AVT1, AVT2].map((a, i) => (
                <div key={i} className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#1d1821]"
                  style={{ marginLeft: i > 0 ? -12 : 0 }}>
                  <img src={a} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-[#d6beff] border-2 border-[#1d1821] flex items-center justify-center"
                style={{ marginLeft: -12 }}>
                <span className="text-[10px] font-bold text-[#4b386e]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>+4</span>
              </div>
            </div>
            <span className="text-[14px] text-[#b0a8b4]" style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>6 Buddies Attending</span>
          </div>

          {/* Vibe note */}
          <div className="rounded-[32px] p-4 flex items-start justify-between gap-4"
            style={{ backdropFilter: "blur(10px)", background: "rgba(41,35,47,0.4)" }}>
            <div>
              <p className="text-[10px] font-bold tracking-[1px] uppercase text-[#fff9e4] mb-1"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>The Vibe</p>
              <p className="text-[14px] text-[#faf0fd] leading-[22.75px]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                Watching Nolan&apos;s masterpiece on a massive 4K projector with Dolby Atmos. We&apos;ve got space-themed snacks and plenty of blankets. Bring your own star-chart!
              </p>
            </div>
            <div className="relative w-[13.5px] h-[13.5px] shrink-0 mt-1">
              <Image src="/assets/ProfileStep4/pencil.svg" alt="Edit" fill className="object-contain" />
            </div>
          </div>

          {/* Date / location chips */}
          <div className="flex flex-col gap-2">
            {[
              { icon: "/assets/MyPosts/calender.svg", iconW: 10.5, iconH: 11.667, text: "SAT, OCT 14 • 8:00 PM" },
              { icon: "/assets/CreatePostVenue/location.svg", iconW: 9.333, iconH: 11.667, text: "SKYLINE LOUNGE" },
            ].map(item => (
              <div key={item.text}
                className="flex items-center gap-2 px-3 py-2 rounded-[6px] bg-[#29232f] self-start"
                style={{ border: "1px solid rgba(75,70,79,0.2)" }}>
                <div className="relative shrink-0" style={{ width: item.iconW, height: item.iconH }}>
                  <Image src={item.icon} alt="" fill className="object-contain" />
                </div>
                <span className="text-[11px] font-bold text-[#faf0fd]"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA section */}
      <div className="flex flex-col gap-4">
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={onPublish}
          className="w-full py-5 rounded-full flex items-center justify-center gap-3"
          style={{ backgroundImage: "linear-gradient(169deg, #fe97b9, #e582a4)", boxShadow: "0 0 12.5px rgba(254,151,185,0.4)" }}>
          <Image src={`${ED}/arrow.svg`} alt="" width={19} height={16} className="object-contain" />
          <span className="text-[18px] font-extrabold text-white tracking-[-0.45px]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Publish Movie Plan</span>
        </motion.button>
        <button className="w-full py-[17px] rounded-full text-[14px] font-bold text-[#b0a8b4] tracking-[0.35px]"
          style={{
            fontFamily: "'Be Vietnam Pro', sans-serif",
            backdropFilter: "blur(10px)",
            background: "rgba(41,35,47,0.4)",
            border: "1px solid rgba(75,70,79,0.1)",
          }}>
          Save as Private Draft
        </button>
        <button onClick={onBack}
          className="text-[14px] text-[#b0a8b4] text-center"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>← Edit details</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Main flow controller
// ─────────────────────────────────────────────────────────────
interface CreatePostFlowProps {
  onClose: () => void;
  onPublish?: () => void;
}

export default function CreatePostFlow({ onClose, onPublish }: CreatePostFlowProps) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);

  const goNext = () => { setDir(1);  setStep(s => Math.min(s + 1, 4)); };
  const goBack = () => {
    if (step === 0) { onClose(); return; }
    setDir(-1); setStep(s => s - 1);
  };

  const current = STEPS[step];
  const assetFolders = [B, V, DT, ED, ED]; // progressstar per step folder
  const progStarSrc = [
    `${B}/progressstar.svg`,
    `${V}/progressstar.svg`,
    `${DT}/progressstar.svg`,
    `${ED}/progressstar.svg`,
    `${ED}/progressstar.svg`,
  ];
  const smilySrc = [
    `${B}/smily.svg`,
    `${V}/smily.svg`,
    `${DT}/smily.svg`,
    `${ED}/smily.svg`,
    `${ED}/smily.svg`,
  ];
  const backSrc = [
    `${B}/backarrow.svg`,
    `${V}/backarrow.svg`,
    `${DT}/backarrow.svg`,
    `${ED}/backarrow.svg`,
    `${ED}/backarrow.svg`,
  ];

  const slideVariants = {
    enter: (d: number) => ({ x: `${d * 100}%`, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:  (d: number) => ({ x: `${-d * 100}%`, opacity: 0 }),
  };

  return (
    <div className="relative w-full min-h-screen bg-[#110d15]">

      {/* ── FIXED: header + progress bar ── */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#110d15]">
        {/* Back + title */}
        <div className="flex items-center gap-[79px] pl-6 pr-[132px] py-4 bg-[#110d15]">
          <button onClick={goBack}
            className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/10 transition-colors">
            <div className="relative w-4 h-4">
              <Image src={backSrc[step]} alt="Back" fill className="object-contain" />
            </div>
          </button>
          <span className="text-[24px] font-bold italic tracking-[-0.6px] text-[#fe97b9] capitalize"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>create post</span>
        </div>

        {/* Progress section */}
        <div className="relative px-6 pb-4">
          {/* Smiley sticker — top-right */}
          <div className="absolute right-4 top-[-4px] w-9 h-9">
            <Image src={smilySrc[step]} alt="" fill className="object-contain" />
          </div>

          {/* Step label + heading + counter */}
          <div className="flex items-end justify-between mb-3 pr-10">
            <div>
              <p className="text-[12px] font-semibold tracking-[1.2px] uppercase text-[#fff9e4]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Step {current.num}</p>
              <h2 className="text-[30px] font-extrabold text-[#faf0fd] leading-9"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{current.title}</h2>
            </div>
            <div className="text-right shrink-0 pb-1">
              <span className="text-[18px] font-semibold text-[#fe97b9]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{step + 1}</span>
              <span className="text-[14px] text-[#b0a8b4]"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>/5</span>
            </div>
          </div>

          {/* Animated bar */}
          <div className="relative h-2 w-full rounded-full bg-[#29232f] overflow-clip">
            <motion.div
              className="absolute inset-y-0 left-0 h-full rounded-full"
              animate={{ width: `${current.pct}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{ backgroundImage: "linear-gradient(to right, #fe97b9, #e582a4, #d6beff)" }}
            />
          </div>

          {/* Progress star marker */}
          <motion.div
            className="absolute w-[13px] h-[13px] -translate-x-1/2"
            style={{ bottom: 8 }}
            animate={{ left: `${current.pct}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Image src={progStarSrc[step]} alt="" fill className="object-contain" />
          </motion.div>
        </div>
      </div>

      {/* ── Scrollable step content (pt accounts for fixed header ~170px) ── */}
      <div className="overflow-y-auto pt-[170px] relative">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
          >
            {step === 0 && <Step1 onNext={goNext} />}
            {step === 1 && <Step2 onNext={goNext} onBack={goBack} />}
            {step === 2 && <Step3 onNext={goNext} onBack={goBack} />}
            {step === 3 && <Step4 onNext={goNext} onBack={goBack} />}
            {step === 4 && <Step5 onPublish={() => { onPublish?.(); onClose(); }} onBack={goBack} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
