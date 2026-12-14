import type { FaqCategory } from "@/data/faq";

/** Row of anchor links that jump to each FAQ section. */
export function FaqCategoryNav({ categories }: { categories: FaqCategory[] }) {
  return (
    <nav aria-label="FAQ categories" className="border-b border-gray-200 bg-white">
      <ul className="mx-auto flex max-w-[936px] flex-wrap justify-center gap-x-10 gap-y-2 px-6 py-4">
        {categories.map(({ id, title, icon: Icon }) => (
          <li key={id}>
            <a href={`#${id}`} className="flex items-center gap-2 text-[13px] font-medium text-gray-600"><Icon className="h-3.5 w-3.5" />{title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
