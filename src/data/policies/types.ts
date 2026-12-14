import type { LucideIcon } from "lucide-react";
import type { StaticImageData } from "next/image";

export type PolicySection = { title: string; body: string };
export type PolicyFact = { icon: LucideIcon; label: string; value: string };
export type PolicyTag = { icon: LucideIcon; label: string };
export type PolicyLink = { icon: LucideIcon; label: string; href: string };

/** Coloured alert box. Wrap words in **double stars** to make them bold. */
export type PolicyNotice = { tone: "warning" | "danger"; title: string; body: string };

/**
 * Everything a legal/policy page needs. Only title, subtitle, heroImage, sections
 * and contact are required; every other block shows up only when it is provided.
 */
export type PolicyContent = {
  badge: string;
  badgeIcon?: LucideIcon;
  title: string;
  subtitle: string;
  heroImage: StaticImageData;
  facts?: PolicyFact[];
  intro?: { title: string; body: string; icon?: LucideIcon };
  notice?: PolicyNotice;
  tags?: PolicyTag[];
  sections: PolicySection[];
  linkCard?: { title: string; text: string; label: string; href: string };
  contact: { title?: string; text: string; email: string };
  bottomLinks?: PolicyLink[];
};
