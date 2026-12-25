import localFont from "next/font/local";
import "./globals.css";
import { ChristmasDecorations } from "@/components/ui/ChristmasDecorations";

const sora = localFont({
  src: "../assets/fonts/Sora-VariableFont_wght.woff2",
  variable: "--font-sora",
  display: "swap",
});

export const metadata = {
  title: "LayerCrow — Sculptural 3D-Printed Architectural Lamps",
  description:
    "LayerCrow designs premium, minimal 3D-printed lamps engineered layer by layer from sustainable biopolymers. Warm ambient illumination meets parametric geometry.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={sora.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        style={{ backgroundColor: "#F2EFE9" }}
        className="antialiased bg-[#F2EFE9] text-[#111111] font-sans selection:bg-[#7040D8]/15 selection:text-[#7040D8] min-h-screen"
        suppressHydrationWarning
      >
        {children}
        <ChristmasDecorations />
      </body>
    </html>
  );
}
