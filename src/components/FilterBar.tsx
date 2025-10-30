"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface SortOption {
  value: string;
  label: string;
}

export default function FilterBar({
  tags,
  sortOptions,
  searchPlaceholder = "Search...",
}: {
  tags: string[];
  sortOptions: SortOption[];
  searchPlaceholder?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const tag = sp.get("tag") || "";
  const q = sp.get("q") || "";
  const sort = sp.get("sort") || "";

  const updateParam = (key: string, value?: string) => {
    const params = new URLSearchParams(sp.toString());
    if (value && value.length > 0) params.set(key, value);
    else params.delete(key);
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-3 items-center mb-6">
      {/* Search */}
      <input
        type="search"
        placeholder={searchPlaceholder}
        defaultValue={q}
        onChange={(e) => updateParam("q", e.currentTarget.value)}
        className="border rounded-xl px-3 py-2 text-sm min-w-[220px]"
      />

      {/* Tags */}
      <select
        value={tag}
        onChange={(e) => updateParam("tag", e.currentTarget.value)}
        className="border rounded-xl px-3 py-2 text-sm"
      >
        <option value="">All tags</option>
        {tags.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={sort}
        onChange={(e) => updateParam("sort", e.currentTarget.value)}
        className="border rounded-xl px-3 py-2 text-sm"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
