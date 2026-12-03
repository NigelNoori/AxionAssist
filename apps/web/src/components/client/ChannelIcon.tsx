import { FileText, MessageCircle, MessageSquareText, Phone, Share2, Star } from "lucide-react";
import type { Channel } from "@/lib/demo-data";

const MAP = { call: Phone, chat: MessageCircle, sms: MessageSquareText, social: Share2, form: FileText, review: Star } as const;
export const CHANNEL_LABEL: Record<Channel, string> = { call: "Phone call", chat: "Website chat", sms: "Text message", social: "Social media", form: "Website form", review: "Google review" };

export function ChannelIcon({ channel, className = "w-4 h-4" }: { channel: Channel; className?: string }) {
  const Icon = MAP[channel];
  return <Icon className={className} aria-label={CHANNEL_LABEL[channel]} />;
}
