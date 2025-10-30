import Link from "next/link";
import { client } from "@/sanity/lib/client";
import FilterBar from "@/components/FilterBar";

type Money = { amount?: number | null; currency?: "MNT" | "USD"};

const formatPrice = (p: Money | null | undefined): string => {
  if (!p || p.amount == null || !p.currency) return "";
  return p.currency === "USD"
    ? `$${p.amount.toLocaleString("en-US")}`
    : `${p.amount.toLocaleString("mn-MN")}₮`;
};

const formatDate = (iso?: string|null) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { year:"numeric", month:"short", day:"numeric" }) : "";

type CourseCard = {
  title: string;
  slug: string;
  heroImage?: { asset?: { url?: string } };
  level?: number | null;
  hours?: number | null;
  modules?: number | null;
  modality?: "in_person" | "remote" | "hybrid";
  price?: Money | null;
  startDate?: string | null;
};

type Props = {
  searchParams?: { tag?: string; q?: string; sort?: string; mode?: "any" | "all" };
};

const modalityLabel = (m?: string) =>
  m === "in_person" ? "In Person" :
  m === "remote" ? "Remote" :
  m === "hybrid" ? "In Person & Remote" : "";

//Helpers
const orderBy = (sort?: string) => {
  switch (sort) {
    case "title": return "title asc";
    case "price_asc":  return "price.currency asc, defined(price.amount) desc, price.amount asc";
    case "price_desc": return "price.currency asc, defined(price.amount) desc, price.amount desc";
    default: return "_createdAt desc";
  }
};

const listQuery = (order: string) => `
*[_type=="course"
  && (!defined($tag) || count((coalesce(tags, [])[])[
       lower(string(coalesce(@->title, @.title, @.label, @.name, @))) == lower($tag)
     ]) > 0)
  && (!defined($q) || title match $q)
]
| order(${order})[0...200]{
  title,
  "slug": slug.current,
  heroImage{asset->{url}},
  level, hours, modules, modality,
  startDate,
  price{amount, currency}
}`;

const tagsQuery = `array::unique(*[_type=="course" && defined(tags)].tags[]) | order(@ asc)`;

export default async function CoursesPage({ searchParams }: Props) {
  const tag = searchParams?.tag?.trim()?.toLowerCase() || null;
  const q = searchParams?.q ? `${searchParams.q.trim()}*` : null;
  const sort = searchParams?.sort;

  const [courses, tags] = await Promise.all([
    client.fetch<CourseCard[]>(listQuery(orderBy(sort)), { tag, q }),
    client.fetch<string[]>(tagsQuery),
  ]);

  return (
    <main style={{ padding: "2rem" }}>
      <h1 style={{ fontSize: "1.875rem", fontWeight: 700, marginBottom: "1.5rem" }}>
        Courses
      </h1>

      <FilterBar
        tags={tags}
        sortOptions={[
          { value: "", label: "Newest" },
          { value: "title", label: "Title A→Z" },
          { value: "price_asc", label: "Price low→high" },
          { value: "price_desc", label: "Price high→low" },
          { value: "new", label: "Recently updated" },
        ]}
        searchPlaceholder="Search courses..."
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1rem",
        }}
      >
        {courses.map((c) => (
          <Link key={c.slug} href={`/courses/${c.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 16 }}>
              {c.heroImage?.asset?.url && (
                <img src={c.heroImage.asset.url} alt={c.title}
                     style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 8 }} />
              )}
              <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 12 }}>{c.title}</h2>
              {(Number.isFinite(c.level) || c.hours || c.modules || c.modality) && (
                <p style={{ color: "#6b7280", fontSize: 13, marginTop: 6 }}>
                  {Number.isFinite(c.level) ? `Level ${c.level}` : ""}
                  {Number.isFinite(c.level) && (c.hours || c.modules) ? " - " : ""}
                  {c.hours ? `${c.hours} Hours` : ""}
                  {c.hours && c.modules ? " - " : ""}
                  {c.modules ? `${c.modules} Modules` : ""}
                  {(c.hours || c.modules) && c.modality ? " - " : ""}{modalityLabel(c.modality)}
                  {(Number.isFinite(c.level) || c.hours || c.modules || c.modality) && formatPrice(c.price) ? " - " : ""}
                  {formatPrice(c.price)}
                  {(Number.isFinite(c.level) || c.hours || c.modules || c.modality) && formatDate(c.startDate) ? " - " : ""}
                  {formatDate(c.startDate) ? `Starts ${formatDate(c.startDate)}` : ""}
                </p>
              )}
            </div>
          </Link>
        ))}
        {courses.length === 0 && <p style={{ color: "#6b7280" }}>No courses found.</p>}
      </div>
    </main>
  );
}