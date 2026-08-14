"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import MobileSplash from "./MobileSplash";
import OnboardingFlow from "./OnboardingFlow";
import LoginPage from "./LoginPage";
import SignupPage from "./SignupPage";
import OtpVerificationPage from "./OtpVerificationPage";
import ProfileStep1 from "./ProfileStep1";
import ProfileStep2 from "./ProfileStep2";
import ProfileStep3 from "./ProfileStep3";
import ProfileStep4 from "./ProfileStep4";
import HomeSwipeFeed from "./HomeSwipeFeed";
import PostDetailsPage, { type PostCard } from "./PostDetailsPage";
import PlansPage from "./PlansPage";
import ManageRequestsPage from "./ManageRequestsPage";
import ProfilePage from "./ProfilePage";
import MyPostsPage from "./MyPostsPage";
import CreatePostFlow from "./CreatePostFlow";
import EditProfilePage from "./EditProfilePage";

type Screen =
  | "splash" | "onboarding" | "login" | "signup" | "otp"
  | "profile1" | "profile2" | "profile3" | "profile4"
  | "home" | "postDetails" | "plans" | "manageRequests" | "userProfile" | "myPosts" | "createPost" | "editProfile";

const PROFILE_SCREENS: Screen[] = ["profile1", "profile2", "profile3", "profile4"];
const PROGRESS: Record<string, number> = { profile1: 25, profile2: 50, profile3: 75, profile4: 100 };
const STEP_NUM: Record<string, string> = { profile1: "01", profile2: "02", profile3: "03", profile4: "04" };
const STEP_IDX: Record<string, string> = { profile1: "1", profile2: "2", profile3: "3", profile4: "4" };

export default function MobileApp() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [signupEmail, setSignupEmail] = useState("");
  const [selectedCard, setSelectedCard] = useState<PostCard | null>(null);

  const isProfile = PROFILE_SCREENS.includes(screen);

  // overflow:clip clips without creating a scroll container, so position:sticky works on child top-bars
  return (
    <div className="relative w-full" style={{ overflow: "clip" }}>

      {/* ── Sticky progress bar — persists across all 4 profile steps ── */}
      {isProfile && (
        <div
          className="fixed top-0 left-0 right-0 z-50 px-6 pt-4 pb-3"
          style={{ background: "#110d15", borderBottom: "1px solid rgba(75,70,79,0.12)" }}
        >
          <div className="max-w-[320px]">
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-[14px] font-bold tracking-[1.4px] uppercase text-[#fff9e4]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Step {STEP_NUM[screen]}
              </span>
              <span
                className="text-[14px] text-[#b0a8b4]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {STEP_IDX[screen]} / 4
              </span>
            </div>
            <div className="relative h-2 w-full rounded-full bg-[#29232f] overflow-clip">
              <motion.div
                className="absolute inset-y-0 left-0 h-full rounded-full"
                animate={{ width: `${PROGRESS[screen]}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                style={{ backgroundImage: "linear-gradient(to right, #fe97b9, #e582a4, #d6beff)" }}
              />
            </div>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {screen === "splash" && (
          <motion.div
            key="splash"
            initial={{ opacity: 1, y: 0 }}
            exit={{ y: "-6%", opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          >
            <MobileSplash
              onGetStarted={() => setScreen("onboarding")}
              onSignIn={() => setScreen("signup")}
            />
          </motion.div>
        )}

        {screen === "onboarding" && (
          <motion.div
            key="onboarding"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
          >
            <OnboardingFlow onComplete={() => setScreen("login")} />
          </motion.div>
        )}

        {screen === "login" && (
          <motion.div
            key="login"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
          >
            <LoginPage
              onCreateAccount={() => setScreen("signup")}
              onLogin={() => setScreen("home")}
            />
          </motion.div>
        )}

        {screen === "signup" && (
          <motion.div
            key="signup"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
          >
            <SignupPage
              onBack={() => setScreen("login")}
              onSignup={(email) => {
                setSignupEmail(email);
                setScreen("otp");
              }}
            />
          </motion.div>
        )}

        {screen === "otp" && (
          <motion.div
            key="otp"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
          >
            <OtpVerificationPage
              email={signupEmail}
              onBack={() => setScreen("signup")}
              onVerified={() => setScreen("profile1")}
            />
          </motion.div>
        )}

        {screen === "profile1" && (
          <motion.div
            key="profile1"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-6%", opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
          >
            <ProfileStep1
              onNext={() => setScreen("profile2")}
              onSkip={() => setScreen("profile2")}
            />
          </motion.div>
        )}

        {screen === "profile2" && (
          <motion.div
            key="profile2"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-6%", opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
          >
            <ProfileStep2
              onNext={() => setScreen("profile3")}
              onSkip={() => setScreen("profile3")}
            />
          </motion.div>
        )}

        {screen === "profile3" && (
          <motion.div
            key="profile3"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-6%", opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
          >
            <ProfileStep3
              onNext={() => setScreen("profile4")}
              onSkip={() => setScreen("profile4")}
            />
          </motion.div>
        )}

        {screen === "profile4" && (
          <motion.div
            key="profile4"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
          >
            <ProfileStep4
              onComplete={() => setScreen("home")}
              onBack={() => setScreen("profile3")}
            />
          </motion.div>
        )}
        {screen === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          >
            <HomeSwipeFeed
              onOpenDetails={(card) => {
                setSelectedCard(card);
                setScreen("postDetails");
              }}
              onNavigatePlans={() => setScreen("plans")}
              onNavigateProfile={() => setScreen("userProfile")}
            />
          </motion.div>
        )}

        {screen === "plans" && (
          <motion.div
            key="plans"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
          >
            <PlansPage
              onNavigateHome={() => setScreen("home")}
              onManageRequests={() => setScreen("manageRequests")}
              onNavigateProfile={() => setScreen("userProfile")}
              onCreatePost={() => setScreen("createPost")}
            />
          </motion.div>
        )}

        {screen === "userProfile" && (
          <motion.div
            key="userProfile"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
          >
            <ProfilePage
              onNavigateHome={() => setScreen("home")}
              onNavigatePlans={() => setScreen("plans")}
              onNavigateMyPosts={() => setScreen("myPosts")}
              onEditProfile={() => setScreen("editProfile")}
              onLogout={() => setScreen("splash")}
            />
          </motion.div>
        )}

        {screen === "editProfile" && (
          <motion.div
            key="editProfile"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
          >
            <EditProfilePage
              onBack={() => setScreen("userProfile")}
              onSave={() => setScreen("userProfile")}
            />
          </motion.div>
        )}

        {screen === "myPosts" && (
          <motion.div
            key="myPosts"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
          >
            <MyPostsPage onBack={() => setScreen("userProfile")} onCreatePost={() => setScreen("createPost")} />
          </motion.div>
        )}

        {screen === "createPost" && (
          <motion.div
            key="createPost"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 28, mass: 0.9 }}
          >
            <CreatePostFlow
              onClose={() => setScreen("plans")}
              onPublish={() => setScreen("plans")}
            />
          </motion.div>
        )}

        {screen === "manageRequests" && (
          <motion.div
            key="manageRequests"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
          >
            <ManageRequestsPage onBack={() => setScreen("plans")} />
          </motion.div>
        )}

        {screen === "postDetails" && selectedCard && (
          <motion.div
            key="postDetails"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
          >
            <PostDetailsPage
              card={selectedCard}
              onBack={() => setScreen("home")}
              onJoin={() => setScreen("home")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
