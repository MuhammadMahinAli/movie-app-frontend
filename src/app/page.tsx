import DesktopLanding from "@/components/DesktopLanding";
import MobileApp from "@/components/MobileApp";

export default function Home() {
  return (
    <main>
      {/* Desktop & Tablet: md and above */}
      <div className="hidden md:block">
        <DesktopLanding />
      </div>

      {/* Mobile: below md — full interactive flow */}
      <div className="block md:hidden">
        <MobileApp />
      </div>
    </main>
  );
}
