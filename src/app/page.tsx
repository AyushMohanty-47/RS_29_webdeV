import CyberHero from "@/components/CyberHero";
import DomainsScroll from "@/components/DomainsScroll";
import ContactsFooter from "@/components/ContactsFooter";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-black">
      {/* Section 1 — Hero: raining cyberpunk city (image 3 style) */}
      <CyberHero />

      {/* Section 2 — Domains: red-pink gradient scroll (image 2 style) */}
      <DomainsScroll />

      {/* Section 3 — Contacts / Footer: yellow + red graffiti (image 1 style) */}
      <ContactsFooter />
    </main>
  );
}
