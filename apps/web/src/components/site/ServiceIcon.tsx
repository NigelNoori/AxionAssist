import { Bot, Code2, Megaphone, PenTool } from "lucide-react";
import type { Service } from "@/data/marketing";

export function ServiceIcon({ name, className = "w-5 h-5" }: { name: Service["icon"]; className?: string }) {
  const Icon = { code: Code2, bot: Bot, pen: PenTool, megaphone: Megaphone }[name];
  return <Icon className={`${className} text-[#008A7E] dark:text-[#00E5D1]`} />;
}
