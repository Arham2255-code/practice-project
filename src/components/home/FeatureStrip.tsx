import { IconBox } from "@/components/ui/IconBox";
import { features } from "@/data/home";

export function FeatureStrip() {
  return (
    <section className="border-b border-line bg-ice px-6 py-12">
      <div className="mx-auto grid max-w-[1090px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div key={f.title} className="card-border flex gap-3.5 px-5 py-[22px] lg:h-[103px]">
            <IconBox icon={f.icon} />
            <div><h3 className="mb-[3px] text-[14.5px] font-semibold">{f.title}</h3><p className="text-[12.5px] leading-normal text-[#586578]">{f.text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
