import ChristmasPage from "@/components/christmas/ChristmasPage";

type ScriptItem = { src?: string; code?: string };

export default function ChristmasRoute({ html, scripts }: { html: string; scripts: ScriptItem[] }) {
  return <ChristmasPage html={html} scripts={scripts} />;
}
