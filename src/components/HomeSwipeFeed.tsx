"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "motion/react";
import Image from "next/image";
import type { PostCard } from "./PostDetailsPage";

const HSF = "/assets/HomeSwipeFeed";

// ── Card data — posters from Figma (expire ~7 days; replace with CDN images) ──
const INITIAL_CARDS = [
  {
    id: 1,
    title: "Neon Echoes",
    rating: 4.9,
    date: "Friday, Oct 27 • 8:30 PM",
    location: "Starlight Boutique Cinema",
    host: "Sarah's Pick",
    type: "Group",
    poster: "https://www.figma.com/api/mcp/asset/5aa1e648-a98e-4839-94b0-f21667379a21.png",
    avatar: "https://www.figma.com/api/mcp/asset/09369f9a-c47a-4791-9e9b-1ba63ef2b75b.png",
  },
  {
    id: 2,
    title: "After",
    rating: 5.3,
    date: "Friday, Oct 27 • 8:30 PM",
    location: "Netflix",
    host: "Sarah's Pick",
    type: "Duo",
    poster: "https://www.figma.com/api/mcp/asset/0d848e8b-a3af-4593-897e-28597a629e08.png",
    avatar: "https://www.figma.com/api/mcp/asset/b0024101-3749-4dad-af52-c4c45477bad2.png",
  },
  {
    id: 3,
    title: "365 Days",
    rating: 8.3,
    date: "Friday, Oct 27 • 8:30 PM",
    location: "Netflix",
    host: "Grey's Pick",
    type: "Group",
    poster: "https://www.figma.com/api/mcp/asset/f85c3d5e-e571-4361-a25c-9e76fafb4d11.png",
    avatar: "https://www.figma.com/api/mcp/asset/88fd2e7b-db36-468d-a94d-40c9e6f4e1a3.png",
  },
];

type Card = PostCard;

// ── Bottom nav items ──
const NAV_ITEMS = [
  { label: "Home",     icon: "home",             active: true  },
  { label: "Friends",  icon: "group",             active: false },
  { label: "Plans",    icon: "confirmation_number",active: false },
  { label: "Requests", icon: "person_add_alt",    active: false },
  { label: "Profile",  icon: "account_circle",    active: false },
];

// ─────────────────────────────────────────────────────────────
// Draggable card
// ─────────────────────────────────────────────────────────────
function SwipeCard({
  card,
  isTop,
  stackIndex,
  onSwipe,
  onTap,
}: {
  card: Card;
  isTop: boolean;
  stackIndex: number;
  onSwipe: (dir: "left" | "right") => void;
  onTap: (card: Card) => void;
}) {
  const x = useMotionValue(0);
  const didDrag = useRef(false);
  const rotate = useTransform(x, [-300, 0, 300], [-18, 0, 18]);
  const interestedOpacity = useTransform(x, [20, 100], [0, 1]);
  const passOpacity = useTransform(x, [-100, -20], [1, 0]);
  const cardScale = useTransform(x, [-300, 0, 300], [0.97, 1, 0.97]);

  const handleDragStart = () => { didDrag.current = false; };

  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    const { offset, velocity } = info;
    if (Math.abs(offset.x) > 10) didDrag.current = true;
    if (offset.x > 100 || velocity.x > 400) {
      // Swipe right → interested
      animate(x, 650, { duration: 0.35, ease: "easeOut" });
      setTimeout(() => onSwipe("right"), 300);
    } else if (offset.x < -100 || velocity.x < -400) {
      // Swipe left → pass
      animate(x, -650, { duration: 0.35, ease: "easeOut" });
      setTimeout(() => onSwipe("left"), 300);
    } else {
      // Snap back
      animate(x, 0, { type: "spring", stiffness: 400, damping: 28 });
    }
  };

  // Background card styles (cards beneath the top card)
  if (!isTop) {
    return (
      <motion.div
        className="absolute inset-0 rounded-[48px] bg-[#231d28] opacity-40"
        style={{ rotate: -2, zIndex: -stackIndex }}
        initial={{ scale: 0.95, y: 10 }}
        animate={{ scale: 0.95, y: 10 }}
      />
    );
  }

  return (
    <motion.div
      className="absolute inset-0 rounded-[48px] overflow-hidden cursor-grab active:cursor-grabbing"
      style={{ x, rotate, scale: cardScale, zIndex: 10, boxShadow: "0 20px 40px rgba(0,0,0,0.6)" }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={() => { if (!didDrag.current) onTap(card); }}
    >
      {/* ── Movie poster ── */}
      <div className="relative h-[58%] w-full overflow-hidden bg-[#231d28]">
        <img
          src={card.poster}
          alt={card.title}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          draggable={false}
        />

        {/* Host overlay — top-left */}
        <div
          className="absolute top-4 left-4 flex items-center gap-3 px-[9px] py-[9px] rounded-full"
          style={{
            backdropFilter: "blur(6px)",
            background: "rgba(17,13,21,0.4)",
            border: "1px solid rgba(75,70,79,0.2)",
          }}
        >
          <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 bg-[#302936]">
            <img src={card.avatar} alt={card.host} className="w-full h-full object-cover" draggable={false} />
          </div>
          <span
            className="text-[12px] font-bold text-[#faf0fd] pr-2"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            {card.host}
          </span>
        </div>

        {/* Type pill — top-right */}
        <div
          className="absolute top-4 right-4 px-[17px] py-[7px] rounded-full"
          style={{
            backdropFilter: "blur(6px)",
            background: "rgba(254,151,185,0.2)",
            border: "1px solid rgba(254,151,185,0.4)",
            boxShadow: "0 0 15px rgba(254,151,185,0.3)",
          }}
        >
          <span
            className="text-[10px] font-bold tracking-[1px] uppercase text-[#fe97b9]"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            {card.type}
          </span>
        </div>

        {/* INTERESTED overlay — shown when dragging right */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: interestedOpacity }}
        >
          <div
            className="px-6 py-3 rounded-full border-4 border-[#4ade80] rotate-[-20deg]"
            style={{ background: "rgba(74,222,128,0.15)" }}
          >
            <span
              className="text-[28px] font-extrabold text-[#4ade80] tracking-[3px] uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              LIKE
            </span>
          </div>
        </motion.div>

        {/* PASS overlay — shown when dragging left */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: passOpacity }}
        >
          <div
            className="px-6 py-3 rounded-full border-4 border-[#f87171] rotate-[20deg]"
            style={{ background: "rgba(248,113,113,0.15)" }}
          >
            <span
              className="text-[28px] font-extrabold text-[#f87171] tracking-[3px] uppercase"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              PASS
            </span>
          </div>
        </motion.div>

        {/* Gradient fade at bottom */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to top, #1d1821 0%, rgba(29,24,33,0) 50%)" }}
        />
      </div>

      {/* ── Info area ── */}
      <div className="relative bg-[#1d1821] flex flex-col gap-4 p-6 h-[42%]">
        {/* Title + rating */}
        <div className="flex items-center justify-between">
          <h2
            className="text-[30px] font-extrabold tracking-[-0.75px] text-[#faf0fd]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {card.title}
          </h2>
          <div className="flex items-center gap-1">
            <div className="relative w-[11.667px] h-[11.083px] shrink-0">
              <Image src={`${HSF}/star.svg`} alt="" fill className="object-contain" />
            </div>
            <span
              className="text-[14px] font-bold text-[#fff9e4]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              {card.rating}
            </span>
          </div>
        </div>

        {/* Date & location */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="relative w-[13.5px] h-[15px] shrink-0">
              <Image src={`${HSF}/ticket.svg`} alt="" fill className="object-contain" />
            </div>
            <span
              className="text-[14px] text-[#b0a8b4]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              {card.date}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-[12px] h-[15px] shrink-0">
              <Image src={`${HSF}/movieicon.svg`} alt="" fill className="object-contain" />
            </div>
            <span
              className="text-[14px] text-[#b0a8b4]"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              {card.location}
            </span>
          </div>
        </div>

        {/* Yellow sticker — bottom-right */}
        <div
          className="absolute bottom-0 right-0 w-[75.9px] h-[75.9px] flex items-center justify-center"
          style={{ transform: "rotate(12deg)" }}
        >
          <div
            className="w-16 h-16 rounded-[48px] bg-[#f7ee96] flex items-center justify-center"
            style={{ boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
          >
            <div className="relative w-[30px] h-6">
              <Image src={`${HSF}/movieicon.svg`} alt="" fill className="object-contain" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────
// Main page
// ─────────────────────────────────────────────────────────────
interface HomeSwipeFeedProps {
  onOpenDetails?: (card: PostCard) => void;
  onNavigatePlans?: () => void;
  onNavigateProfile?: () => void;
}

export default function HomeSwipeFeed({ onOpenDetails, onNavigatePlans, onNavigateProfile }: HomeSwipeFeedProps) {
  const [cards, setCards] = useState(INITIAL_CARDS);
  const [lastSwiped, setLastSwiped] = useState<Card | null>(null);
  const [swipeHistory, setSwipeHistory] = useState<Card[]>([]);

  const handleSwipe = (dir: "left" | "right") => {
    if (cards.length === 0) return;
    const removed = cards[0];
    setLastSwiped(removed);
    setSwipeHistory(h => [removed, ...h]);
    setTimeout(() => {
      setCards(prev => prev.slice(1));
    }, 350);
  };

  const handleUndo = () => {
    if (swipeHistory.length === 0) return;
    const [last, ...rest] = swipeHistory;
    setCards(prev => [last, ...prev]);
    setSwipeHistory(rest);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#110d15] flex flex-col" style={{ overflow: "clip" }}>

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
        <div className="relative w-[30px] h-[30px]">
          <Image src={`${HSF}/bell.svg`} alt="Notifications" fill className="object-contain" />
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="relative flex-1 flex flex-col items-center px-6 pt-10 pb-[88px]">

        {/* Ambient blobs */}
        <div
          className="absolute top-40 left-[-10%] right-[44%] h-64 rounded-full pointer-events-none"
          style={{ background: "rgba(254,151,185,0.2)", filter: "blur(60px)" }}
        />
        <div
          className="absolute bottom-60 left-[28%] right-[-10%] h-80 rounded-full pointer-events-none"
          style={{ background: "rgba(214,190,255,0.2)", filter: "blur(75px)" }}
        />

        {/* Floating sparkle top-left */}
        <div
          className="absolute left-10 top-32 w-[25px] h-[23.75px] pointer-events-none"
        >
          <Image src="/assets/sparkles.svg" alt="" fill className="object-contain" />
        </div>

        {/* Floating heart top-right */}
        <div
          className="absolute right-7 pointer-events-none opacity-80"
          style={{ top: 189, transform: "rotate(12deg)", filter: "drop-shadow(0 4px 5px rgba(0,0,0,0.3))" }}
        >
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 36, color: "#fe97b9" }}
          >
            favorite
          </span>
        </div>

        {/* Floating ticket bottom-left */}
        <div
          className="absolute left-0 pointer-events-none"
          style={{ bottom: 266, transform: "rotate(-12deg)", filter: "drop-shadow(0 4px 5px rgba(0,0,0,0.3))" }}
        >
          <div className="relative w-[48px] h-[48px]">
            <Image src={`${HSF}/ticket.svg`} alt="" fill className="object-contain" style={{ opacity: 0.6 }} />
          </div>
        </div>

        {/* ── Card stack ── */}
        {cards.length === 0 ? (
          /* Empty state */
          <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center px-8">
            <div className="relative w-20 h-20">
              <Image src={`${HSF}/wand.svg`} alt="" fill className="object-contain opacity-40" />
            </div>
            <h2
              className="text-[28px] font-extrabold text-[#faf0fd] tracking-[-0.7px]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              You&apos;re all caught up!
            </h2>
            <p
              className="text-[16px] text-[#b0a8b4] leading-6"
              style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
            >
              Check back later for more movie plans near you.
            </p>
            {swipeHistory.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleUndo}
                className="mt-2 px-6 py-3 rounded-full text-[14px] font-bold text-[#d6beff]"
                style={{ background: "#231d28", border: "1px solid rgba(214,190,255,0.2)" }}
              >
                Undo last pass
              </motion.button>
            )}
          </div>
        ) : (
          <div className="relative w-full flex-1 flex flex-col items-center">
            {/* Card container */}
            <div className="relative w-full" style={{ height: 600 }}>
              {/* Background depth card */}
              {cards.length > 1 && (
                <div
                  className="absolute inset-0 rounded-[48px] bg-[#231d28] opacity-40"
                  style={{
                    transform: "rotate(-2deg) scale(0.95) translateY(10px)",
                    zIndex: 0,
                  }}
                />
              )}

              {/* Active draggable card */}
              <SwipeCard
                key={cards[0].id}
                card={cards[0]}
                isTop={true}
                stackIndex={0}
                onSwipe={handleSwipe}
                onTap={(c) => onOpenDetails?.(c)}
              />
            </div>

            {/* ── Action buttons ── */}
            <div className="flex items-center gap-3 mt-12">

              {/* Pass (cross) */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                onClick={() => handleSwipe("left")}
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: "#231d28",
                  border: "1px solid rgba(255,110,132,0.2)",
                  boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
                }}
              >
                <div className="relative w-[17.5px] h-[17.5px]">
                  <Image src={`${HSF}/cross.svg`} alt="Pass" fill className="object-contain" />
                </div>
              </motion.button>

              {/* Interested */}
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSwipe("right")}
                className="flex items-center gap-3 px-10 py-5 rounded-[48px]"
                style={{
                  backgroundImage: "linear-gradient(162deg, #fe97b9 0%, #e582a4 100%)",
                  boxShadow: "0 10px 15px rgba(254,151,185,0.4)",
                }}
              >
                <div className="relative w-[21px] h-[21px] shrink-0">
                  <Image src={`${HSF}/wand.svg`} alt="" fill className="object-contain" />
                </div>
                <span
                  className="text-[18px] font-extrabold text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Interested
                </span>
              </motion.button>

              {/* Undo (anticlock) */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                onClick={handleUndo}
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: "#231d28",
                  border: "1px solid rgba(214,190,255,0.2)",
                  boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
                  opacity: swipeHistory.length === 0 ? 0.4 : 1,
                }}
              >
                <div className="relative w-[22.5px] h-[26.25px]">
                  <Image src={`${HSF}/anticlock.svg`} alt="Undo" fill className="object-contain" />
                </div>
              </motion.button>
            </div>
          </div>
        )}
      </div>

      {/* ── Bottom Navigation ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between px-[23px] py-[6px] rounded-tl-[48px] rounded-tr-[48px]"
        style={{
          backdropFilter: "blur(20px)",
          background: "rgba(29,24,33,0.9)",
          boxShadow: "0 -10px 40px 0 rgba(0,0,0,0.5)",
        }}
      >
        {NAV_ITEMS.map(item => (
          <button
            key={item.label}
            onClick={
              item.label === "Plans"   ? onNavigatePlans :
              item.label === "Profile" ? onNavigateProfile :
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
              style={{
                fontFamily: "'Be Vietnam Pro', sans-serif",
                color: item.active ? "#faf0fd" : "#d6beff",
              }}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
