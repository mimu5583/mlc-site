import Link from "next/link";
import FilterBar from "@/components/FilterBar";
import { client } from "@/sanity/lib/client";
import { articlesListQuery, articleTagsQuery } from "@/sanity/lib/queries";

type ArticleCard = {
  title: string;
  slug: string;
  coverImage?: { asset?: { url?: string } };
  publishedAt?: string | null;
  publisher?: string | null;
  views?: number | null;
};

const orderBy = (sort?: string) => {
  switch (sort) {
    case "title": return "title asc";
    case "published": return "publishedAt desc";
    case "new": return "_updatedAt desc";
    default: return "_createdAt desc";
  }
};

const formatDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";

export default async function ArticlesPage({
  searchParams,
}: { searchParams?: { tag?: string; q?: string; sort?: string } }) {
  const tag = searchParams?.tag?.trim() || null;
  const q = searchParams?.q ? `${searchParams.q.trim()}*` : null;
  const sort = searchParams?.sort;

  const [articles, tags] = await Promise.all([
    client.fetch<ArticleCard[]>(articlesListQuery(orderBy(sort)), { tag, q }),
    client.fetch<string[]>(articleTagsQuery),
  ]);

  return (
    <main style={{ padding: "2rem" }}>
      <h1 style={{ fontSize: "1.875rem", fontWeight: 700, marginBottom: "1.5rem" }}>Articles</h1>

      <FilterBar
        tags={tags}
        sortOptions={[
          { value: "", label: "Newest" },
          { value: "published", label: "Published date" },
          { value: "title", label: "Title A→Z" },
          { value: "new", label: "Recently updated" },
        ]}
        searchPlaceholder="Search articles..."
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
        {articles.map((a) => (
          <Link key={a.slug} href={`/articles/${a.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 16 }}>
              {a.coverImage?.asset?.url && (
                <img
                  src={a.coverImage.asset.url}
                  alt={a.title}
                  style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 8 }}
                />
              )}
              <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 12 }}>{a.title}</h2>
              {formatDate(a.publishedAt) && (
                <p style={{ color: "#6b7280", fontSize: 12, marginTop: 6 }}>{formatDate(a.publishedAt)}</p>
              )}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 10, fontSize: 13, color: "#2563eb" }}>
                View more →
              </span>
            </div>
          </Link>
        ))}

        {articles.length === 0 && <p style={{ color: "#6b7280" }}>No articles found.</p>}
      </div>
    </main>
  );
}