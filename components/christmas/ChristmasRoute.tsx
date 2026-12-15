import { Playfair_Display, Poppins } from "next/font/google";
import ChristmasPage from "@/components/christmas/ChristmasPage";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-christmas-display", display: "swap" });
const body = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-christmas-body", display: "swap" });

type ScriptItem = { src?: string; code?: string };

export default function ChristmasRoute({ html, scripts }: { html: string; scripts: ScriptItem[] }) {
  return (
    <div className={`${display.variable} ${body.variable}`}>
      <ChristmasPage html={html} scripts={scripts} />
    </div>
  );
}
