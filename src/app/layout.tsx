import type { Metadata } from "next";
import { Chakra_Petch, Saira, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

// Chakra Petch — geometric sans-serif with cut angles, matches ELIANTO vibe
const chakraPetch = Chakra_Petch({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Saira — clean geometric sans-serif, light weights, matches NEOCRON/"free typeface"
const saira = Saira({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Robotics Society // Where Imagination Meets Innovation",
  description:
    "Robotics Society — Where Imagination Meets Innovation. A cyberpunk research collective pushing the bleeding edge of autonomous systems, vision, drones and beyond.",
  keywords: [
    "Robotics Society",
    "Autonomous Systems",
    "Computer Vision",
    "Drone Tech",
    "AI Robotics",
    "Cyberpunk",
    "Where Imagination Meets Innovation",
  ],
  authors: [{ name: "Robotics Society" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${chakraPetch.variable} ${saira.variable} ${jetbrainsMono.variable} antialiased font-body bg-black text-white overflow-x-hidden`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
