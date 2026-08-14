"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import Image from "next/image";

// Profile photo (Figma, expires ~7 days)
const PROFILE_IMG = "https://www.figma.com/api/mcp/asset/ffe5ca7d-0997-4c78-9c92-4495d96870cb.png";

type GenreColor = "purple" | "pink";
interface Genre { id: number; label: string; color: GenreColor; }

const GENRE_OPTIONS = [
  "Sci-Fi", "Horror", "Indie", "Romance", "Action",
  "Comedy", "Drama", "Documentary", "Thriller", "Animation",
];

interface EditProfilePageProps {
  onBack: () => void;
  onSave?: () => void;
}

// ── Preference row ────────────────────────────────────────────
function PrefRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-[#16121a] rounded-[48px] w-full">
      <div className="flex items-center justify-between p-4">
        <div>
          <p className="text-[16px] font-medium text-[#faf0fd]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{label}</p>
          <p className="text-[12px] text-[#b0a8b4]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{value}</p>
        </div>
        <span className="material-symbols-outlined" style={{ fontSize: 14, color: "#fe97b9" }}>chevron_right</span>
      </div>
    </div>
  );
}

// ── Floating label input ──────────────────────────────────────
function FloatInput({
  label, value, onChange, multiline = false,
  prefixIcon,
}: {
  label: string; value: string; onChange: (v: string) => void;
  multiline?: boolean; prefixIcon?: React.ReactNode;
}) {
  return (
    <div className="bg-[#231d28] rounded-[20px] px-4 pt-3 pb-4 flex flex-col gap-1 w-full">
      <label className="text-[12px] text-[#b0a8b4]"
        style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>{label}</label>
      <div className="flex items-center gap-2">
        {prefixIcon}
        {multiline ? (
          <textarea
            value={value}
            onChange={e => onChange(e.target.value)}
            rows={4}
            className="flex-1 bg-transparent text-[16px] text-[#faf0fd] outline-none resize-none leading-6"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={e => onChange(e.target.value)}
            className="flex-1 bg-transparent text-[16px] text-[#faf0fd] outline-none"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          />
        )}
      </div>
    </div>
  );
}

export default function EditProfilePage({ onBack, onSave }: EditProfilePageProps) {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState("Cinema Dreamer");
  const [age, setAge] = useState("24");
  const [pronouns, setPronouns] = useState("They/Them");
  const [location, setLocation] = useState("Los Angeles, CA");
  const [bio, setBio] = useState(
    "A24 enthusiast. I cry at Pixar movies and laugh at horror films. Looking for someone to watch obscure indie documentaries with.",
  );
  const [university, setUniversity] = useState("UCLA Film School");
  const [genres, setGenres] = useState<Genre[]>([
    { id: 1, label: "Sci-Fi", color: "purple" },
    { id: 2, label: "Horror", color: "purple" },
    { id: 3, label: "Indie",  color: "pink"   },
  ]);
  const [showGenrePicker, setShowGenrePicker] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  let nextId = 10;

  const removeGenre = (id: number) => setGenres(prev => prev.filter(g => g.id !== id));
  const addGenre = (label: string) => {
    if (genres.find(g => g.label === label)) return;
    setGenres(prev => [...prev, { id: ++nextId, label, color: "purple" }]);
    setShowGenrePicker(false);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#110d15]" style={{ overflow: "clip" }}>

      {/* ── Sticky header ── */}
      <div
        className="sticky top-0 z-20 flex items-center justify-between px-6 py-4"
        style={{
          backdropFilter: "blur(20px)",
          backgroundImage: "linear-gradient(180deg, #1d1821 0%, rgba(29,24,33,0) 100%), linear-gradient(90deg, rgba(17,13,21,0.8) 0%, rgba(17,13,21,0.8) 100%)",
          boxShadow: "0 4px 30px rgba(0,0,0,0.5)",
        }}
      >
        {/* Close */}
        <button onClick={onBack}
          className="w-8 h-8 flex items-center justify-center">
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: "#faf0fd" }}>close</span>
        </button>

        {/* Title */}
        <span
          className="text-[24px] font-bold tracking-[-0.6px] bg-clip-text text-transparent"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundImage: "linear-gradient(165deg, #fe97b9 0%, #d6beff 100%)",
          }}
        >Edit Profile</span>

        {/* Three-dots */}
        <button className="w-8 h-8 flex items-center justify-center">
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: "#faf0fd" }}>more_horiz</span>
        </button>
      </div>

      {/* ── Scrollable content ── */}
      <div className="flex flex-col gap-8 px-6 py-8 pb-32 max-w-[512px] mx-auto">

        {/* ── Photo section ── */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            {/* Avatar ring */}
            <div
              className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#302936] flex items-center justify-center"
              style={{ boxShadow: "0 0 30px rgba(254,151,185,0.3)" }}
              onClick={() => fileRef.current?.click()}
            >
              <img
                src={photoUrl || PROFILE_IMG}
                alt="Profile"
                className="w-full h-full object-cover cursor-pointer"
              />
            </div>
            {/* Pink edit badge */}
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute bottom-1 right-0.5 w-[35px] h-[35px] rounded-full flex items-center justify-center"
              style={{
                backgroundImage: "linear-gradient(135deg, #fe97b9, #e582a4)",
                boxShadow: "0 10px 15px -3px rgba(254,151,185,0.4)",
              }}
            >
              <div className="relative w-[10.5px] h-[10.5px]">
                <Image src="/assets/ProfileStep4/pencil.svg" alt="Edit" fill className="object-contain" />
              </div>
            </button>
          </div>
          <button
            onClick={() => fileRef.current?.click()}
            className="text-[14px] text-[#d6beff]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            Change Profile Photo
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) setPhotoUrl(URL.createObjectURL(f)); }} />
        </div>

        {/* ── Basic Info ── */}
        <div className="flex flex-col gap-4">
          <FloatInput label="Display Name" value={displayName} onChange={setDisplayName} />

          {/* Age + Pronouns side by side */}
          <div className="flex gap-4">
            <FloatInput label="Age" value={age} onChange={setAge} />
            <FloatInput label="Pronouns" value={pronouns} onChange={setPronouns} />
          </div>

          {/* City / Location */}
          <FloatInput
            label="City / Location"
            value={location}
            onChange={setLocation}
            prefixIcon={
              <div className="relative w-[9.333px] h-[11.667px] shrink-0">
                <Image src="/assets/ProfileStep1/location.svg" alt="" fill className="object-contain" />
              </div>
            }
          />

          {/* Bio */}
          <FloatInput label="Bio" value={bio} onChange={setBio} multiline />
        </div>

        {/* ── Favorite Genres ── */}
        <div className="flex flex-col gap-3">
          <p className="text-[14px] font-medium text-[#faf0fd]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>Favorite Genres</p>

          {/* Genre chips */}
          <div className="flex flex-wrap gap-2">
            {genres.map(g => {
              const isPink = g.color === "pink";
              return (
                <span
                  key={g.id}
                  className="flex items-center gap-1 px-[17px] py-[9px] rounded-full text-[14px]"
                  style={{
                    background: isPink ? "rgba(254,151,185,0.2)" : "rgba(214,190,255,0.2)",
                    border: `1px solid ${isPink ? "rgba(254,151,185,0.3)" : "rgba(214,190,255,0.3)"}`,
                    color: isPink ? "#fe97b9" : "#d6beff",
                    fontFamily: "'Be Vietnam Pro', sans-serif",
                    boxShadow: `0 0 15px ${isPink ? "rgba(254,151,185,0.2)" : "rgba(214,190,255,0.2)"}`,
                  }}
                >
                  {g.label}
                  <button onClick={() => removeGenre(g.id)} className="ml-0.5 opacity-70 hover:opacity-100">
                    <span className="material-symbols-outlined" style={{ fontSize: 12, color: "currentColor" }}>close</span>
                  </button>
                </span>
              );
            })}

            {/* Add Genre button */}
            <button
              onClick={() => setShowGenrePicker(v => !v)}
              className="flex items-center gap-1 px-4 py-2 rounded-full text-[14px] text-[#b0a8b4] bg-[#29232f]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 14, color: "#b0a8b4" }}>add</span>
              Add Genre
            </button>
          </div>

          {/* Genre picker dropdown */}
          {showGenrePicker && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap gap-2 p-4 rounded-[24px] bg-[#231d28]"
              style={{ border: "1px solid rgba(75,70,79,0.2)" }}
            >
              {GENRE_OPTIONS.filter(o => !genres.find(g => g.label === o)).map(opt => (
                <button
                  key={opt}
                  onClick={() => addGenre(opt)}
                  className="px-4 py-2 rounded-full text-[13px] text-[#b0a8b4] bg-[#302936] hover:text-[#d6beff] transition-colors"
                  style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* ── University / Work ── */}
        <div className="bg-[#231d28] rounded-[48px] px-4 pt-3 pb-4 flex flex-col gap-1">
          <label className="text-[12px] text-[#b0a8b4]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>University / Work</label>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined" style={{ fontSize: 14, color: "#b0a8b4", fontVariationSettings: "'FILL' 1" }}>school</span>
            <input
              type="text"
              value={university}
              onChange={e => setUniversity(e.target.value)}
              className="flex-1 bg-transparent text-[16px] text-[#faf0fd] outline-none"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            />
          </div>
        </div>

        {/* ── Match Preferences ── */}
        <div className="flex flex-col gap-4">
          <div style={{ borderTop: "1px solid rgba(41,35,47,0.5)", paddingTop: 17 }}>
            <p className="text-[18px] text-[#d6beff]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Match Preferences</p>
          </div>
          <PrefRow label="Looking for"  value="Friends, Dates, Watch Parties" />
          <PrefRow label="Show me" value="Everyone" />
        </div>
      </div>

      {/* ── Fixed Save CTA ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30 px-6 pb-8 pt-4"
        style={{ background: "linear-gradient(to bottom, rgba(17,13,21,0) 0%, #110d15 35%)" }}
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onSave}
          className="w-full py-4 rounded-[48px] flex items-center justify-center relative overflow-hidden"
          style={{
            backgroundImage: "linear-gradient(170deg, #fe97b9 0%, #e582a4 100%)",
            boxShadow: "0 10px 15px rgba(254,151,185,0.4)",
          }}
        >
          <div
            className="absolute inset-0 rounded-[48px] pointer-events-none"
            style={{ boxShadow: "inset 0 4px 10px rgba(255,255,255,0.3)" }}
          />
          <span
            className="text-[18px] font-bold text-[#faf0fd]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Save Changes
          </span>
        </motion.button>
      </div>
    </div>
  );
}
