import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sahasra Peram // Securing the Digital Frontier",
  description: "Portfolio of Sahasra Peram, a Computer Science & Engineering student specializing in Cybersecurity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-[#0A0A0B] text-[#64748B] selection:bg-[#00FF9D] selection:text-[#0A0A0B]`}
      >
        {children}
      </body>
    </html>
  );
}
