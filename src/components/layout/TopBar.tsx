import { siteConfig } from "@/data/site";

export function TopBar() {
  return <div className="grid h-9 place-items-center bg-gradient-to-r from-navy to-brand text-[13px] font-bold text-white">{siteConfig.topBanner}</div>;
}