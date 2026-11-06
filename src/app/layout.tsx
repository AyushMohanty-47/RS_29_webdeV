import type { Metadata } from "next";
import { Orbitron, Rajdhani, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Robotics Society // Where Imagination Meets Innovation",
  description:
    "Robotics Society — Where Imagination Meets Innovation. A cyberpunk-grade research collective pushing the bleeding edge of autonomous systems, computer vision, drones and beyond.",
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
        className={`${orbitron.variable} ${rajdhani.variable} ${jetbrainsMono.variable} antialiased font-rajdhani bg-black text-white overflow-x-hidden`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
