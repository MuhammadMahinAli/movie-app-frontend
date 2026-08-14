"use client";

import { motion } from "motion/react";
import Image from "next/image";

const PS = "/assets/Profile&Settings";

// Profile photo (Figma, expires ~7 days)
const PROFILE_IMG = "https://www.figma.com/api/mcp/asset/c14b6d4b-53a4-4e86-9fac-aef6b0ccf04d.png";

interface ProfilePageProps {
  onNavigateHome?: () => void;
  onNavigatePlans?: () => void;
  onNavigateMyPosts?: () => void;
  onEditProfile?: () => void;
  onLogout?: () => void;
}

// ── Menu row ──────────────────────────────────────────────────
function MenuRow({
  iconSrc,
  iconW,
  iconH,
  label,
  iconBg,
  labelColor = "#faf0fd",
  danger = false,
  onClick,
}: {
  iconSrc: string;
  iconW: number;
  iconH: number;
  label: string;
  iconBg: string;
  labelColor?: string;
  danger?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-full flex items-center justify-between p-5 rounded-[32px]"
      style={{
        background: danger ? "rgba(167,1,56,0.1)" : "#1d1821",
        border: danger ? "1px solid rgba(255,110,132,0.1)" : "none",
      }}
    >
      <div className="flex items-center gap-4">
        {/* Icon circle */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
          style={{ background: iconBg }}
        >
          <div className="relative" style={{ width: iconW, height: iconH }}>
            <Image src={iconSrc} alt="" fill className="object-contain" />
          </div>
        </div>
        <span
          className="text-[18px] font-semibold"
          style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: labelColor }}
        >
          {label}
        </span>
      </div>
      {/* Forward arrow */}
      <div className="relative w-[7.4px] h-3">
        <Image src={`${PS}/forwardarrow.svg`} alt="" fill className="object-contain" />
      </div>
    </motion.button>
  );
}

// ── Bottom nav (Profile active) ───────────────────────────────
const NAV = [
  { label: "Home",     icon: "home",              active: false },
  { label: "Friends",  icon: "group",             active: false },
  { label: "Plans",    icon: "confirmation_number",active: false },
  { label: "Requests", icon: "person_add_alt",    active: false },
  { label: "Profile",  icon: "account_circle",    active: true  },
];

export default function ProfilePage({
  onNavigateHome,
  onNavigatePlans,
  onNavigateMyPosts,
  onEditProfile,
  onLogout,
}: ProfilePageProps) {
  return (
    <div className="relative w-full min-h-screen bg-[#110d15]">

      {/* ── Top App Bar — sticky ── */}
      <div
        className="sticky top-0 z-20 shrink-0 flex items-center justify-between px-6 py-4"
        style={{
          backdropFilter: "blur(12px)",
          background: "rgba(17,13,21,0.8)",
          boxShadow: "0 4px 30px 0 rgba(254,151,185,0.1)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="relative w-[22px] h-[22px]">
            <Image src="/assets/login/logostars.svg" alt="" fill className="object-contain" />
          </div>
          <span
            className="text-[24px] font-extrabold italic tracking-[-0.6px] bg-clip-text text-transparent"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              backgroundImage: "linear-gradient(169deg, #fe97b9 0%, #e582a4 100%)",
            }}
          >
            MoviePartner
          </span>
        </div>
        {/* Bell from Profile&Settings */}
        <div className="relative w-[30px] h-[30px]">
          <Image src={`${PS}/bell.svg`} alt="Notifications" fill className="object-contain" />
        </div>
      </div>

      {/* ── Scrollable content ── */}
      <div className="overflow-y-auto pb-[100px]">
        <div className="flex flex-col gap-10 px-6 pt-[30px] max-w-[672px] mx-auto">

          {/* ── Profile card ── */}
          <div
            className="relative w-full rounded-[48px] overflow-hidden flex flex-col items-center"
            style={{ background: "#231d28", minHeight: 363 }}
          >
            {/* Gradient glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ backgroundImage: "linear-gradient(47deg, rgba(254,151,185,0.1) 0%, rgba(214,190,255,0.05) 100%)" }}
            />

            {/* ── Centred upper section ── */}
            <div className="relative flex flex-col items-center pt-8 pb-4 gap-1 w-full px-6">
              {/* Avatar with pink ring */}
              <div className="relative">
                <div
                  className="w-32 h-32 rounded-full p-2"
                  style={{
                    border: "4px solid #fe97b9",
                    boxShadow: "0 0 30px rgba(254,151,185,0.2)",
                    background: "transparent",
                  }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img src={PROFILE_IMG} alt="Profile" className="w-full h-full object-cover" />
                  </div>
                </div>
                {/* Verified check badge */}
                <div
                  className="absolute bottom-[7.75px] right-[8px] w-7 h-7 rounded-full bg-[#fff9e4] flex items-center justify-center"
                  style={{ boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
                >
                  <div className="relative w-[12.833px] h-[12.25px]">
                    <Image src={`${PS}/check.svg`} alt="Verified" fill className="object-contain" />
                  </div>
                </div>
              </div>

              {/* Name */}
              <h2
                className="text-[24px] font-bold text-[#faf0fd] text-center leading-8 mt-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Amelie Laurent
              </h2>

              {/* Handle */}
              <p
                className="text-[14px] text-[#d6beff] text-center leading-5"
                style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
              >
                @thecinephile_dreamer
              </p>
            </div>

            {/* Stats strip */}
            <div
              className="mx-8 mb-6 flex items-center justify-between px-4 py-4 rounded-[32px] w-[calc(100%-4rem)]"
              style={{
                backdropFilter: "blur(6px)",
                background: "rgba(22,18,26,0.5)",
              }}
            >
              {[
                { value: "1.2k", label: "Reviews" },
                { value: "4.8k", label: "Buddies" },
                { value: "86",   label: "Watchlists" },
              ].map((stat, i) => (
                <div key={stat.label} className="flex items-center">
                  {i > 0 && <div className="w-px self-stretch mx-4 bg-[rgba(75,70,79,0.3)]" />}
                  <div className="flex flex-col items-center">
                    <span
                      className="text-[20px] font-semibold text-[#fff9e4] leading-7"
                      style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                    >
                      {stat.value}
                    </span>
                    <span
                      className="text-[10px] text-[#b0a8b4] tracking-[1px] uppercase"
                      style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
                    >
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Menu rows ── */}
          <div className="flex flex-col gap-3">
            <MenuRow
              iconSrc={`${PS}/edit.svg`}
              iconW={20} iconH={20}
              label="Edit Profile"
              iconBg="rgba(254,151,185,0.2)"
              onClick={onEditProfile}
            />
            <MenuRow
              iconSrc={`${PS}/myposts.svg`}
              iconW={20} iconH={18}
              label="My Posts"
              iconBg="rgba(214,190,255,0.2)"
              onClick={onNavigateMyPosts}
            />
            <MenuRow
              iconSrc={`${PS}/saved.svg`}
              iconW={14} iconH={18}
              label="Saved Posts"
              iconBg="rgba(255,249,228,0.2)"
            />
            <MenuRow
              iconSrc={`${PS}/billing.svg`}
              iconW={22} iconH={16}
              label="Billing"
              iconBg="rgba(90,71,126,0.4)"
            />
            <MenuRow
              iconSrc={`${PS}/privacy.svg`}
              iconW={16} iconH={20}
              label="Privacy"
              iconBg="rgba(75,70,79,0.5)"
            />
            <MenuRow
              iconSrc={`${PS}/subscription.svg`}
              iconW={22} iconH={22}
              label="Subscription"
              iconBg="rgba(90,71,126,0.4)"
            />

            {/* Logout */}
            <div className="pt-4">
              <MenuRow
                iconSrc={`${PS}/logout.svg`}
                iconW={18} iconH={18}
                label="Logout"
                iconBg="rgba(255,110,132,0.2)"
                labelColor="#ff6e84"
                danger
                onClick={onLogout}
              />
            </div>
          </div>

          {/* ── Film strip footer ── */}
          <div className="flex justify-center pb-4 opacity-30">
            <div className="flex items-center gap-2" style={{ transform: "rotate(-2deg)" }}>
              {[0,1,2,3].map(i => (
                <div key={i} className="relative w-[30px] h-6">
                  <Image src="/assets/HomeSwipeFeed/movieicon.svg" alt="" fill className="object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Nav (Profile active) ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between px-[23px] py-[6px] rounded-tl-[48px] rounded-tr-[48px]"
        style={{
          backdropFilter: "blur(20px)",
          background: "rgba(29,24,33,0.9)",
          boxShadow: "0 -10px 40px rgba(0,0,0,0.5)",
        }}
      >
        {NAV.map(item => (
          <button
            key={item.label}
            onClick={
              item.label === "Home"  ? onNavigateHome :
              item.label === "Plans" ? onNavigatePlans :
              undefined
            }
            className="flex flex-col items-center justify-center gap-[6px] h-[65px] w-[58px] rounded-full transition-all"
            style={item.active ? {
              backgroundImage: "linear-gradient(132deg, #fe97b9 0%, #e582a4 100%)",
              filter: "drop-shadow(0 0 7.5px rgba(254,151,185,0.4))",
            } : {}}
          >
            <span
              className="material-symbols-outlined"
              style={{
                fontSize: 18,
                color: item.active ? "#faf0fd" : "#d6beff",
                fontVariationSettings: "'FILL' 1",
              }}
            >
              {item.icon}
            </span>
            <span
              className="text-[10px] tracking-[0.25px]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif", color: item.active ? "#faf0fd" : "#d6beff" }}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
