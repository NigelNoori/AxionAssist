import { Globe, Megaphone, MessageSquare, PhoneCall, Share2, Star } from "lucide-react";
import type { Service } from "@/data/marketing";

export function ServiceIcon({ name, className = "w-5 h-5" }: { name: Service["icon"]; className?: string }) {
  const Icon = { globe: Globe, message: MessageSquare, phone: PhoneCall, star: Star, share: Share2, megaphone: Megaphone }[name];
  return <Icon className={`${className} text-[#008A7E] dark:text-[#00E5D1]`} />;
}
