import VideoBackground from "@/components/VideoBackground";
import CyberHero from "@/components/CyberHero";
import DomainsScroll from "@/components/DomainsScroll";
import ContactsFooter from "@/components/ContactsFooter";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-black">
      {/* Layer 0: live cyberpunk video — fixed behind everything */}
      <VideoBackground />

      {/* Layer 1: scrollable content on top */}
      <main className="relative z-10 flex min-h-screen flex-col">
        {/* Section 1 — Hero: minimal, dark blue + dark red */}
        <CyberHero />

        {/* Section 2 — Domains: full cyberpunk neon rainbow */}
        <DomainsScroll />

        {/* Section 3 — Contacts / Footer: minimal, dark blue + dark red */}
        <ContactsFooter />
      </main>
    </div>
  );
}
