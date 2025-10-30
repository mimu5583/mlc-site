// app/articles/[slug]/page.tsx
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { articleBySlugQuery } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import imageUrlBuilder from "@sanity/image-url";
import Views from "@/components/Views";

type Related = { title: string; slug: string; coverImage?: { asset?: { url?: string } }; publishedAt?: string | null };
type Article = {
  title: string;
  coverImage?: { asset?: { url?: string } };
  publishedAt?: string | null;
  publisher?: string | null;
  views?: number | null;
  tags?: string[];
  body?: any[];
  related?: Related[];
};

const fmtDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";

const builder = imageUrlBuilder(client);
const urlFor = (src: any) => builder.image(src).fit("max").auto("format").width(1600).url();

const ptComponents = {
  block: {
    normal: ({ children }: any) => (
      <p style={{ margin: "1rem 0", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
        {children}
      </p>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul style={{ margin: "0.75rem 0 0.75rem 1.25rem", listStyle: "disc", lineHeight: 1.7 }}>
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol style={{ margin: "0.75rem 0 0.75rem 1.25rem", listStyle: "decimal", lineHeight: 1.7 }}>
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => <li style={{ marginTop: 6 }}>{children}</li>,
    number: ({ children }: any) => <li style={{ marginTop: 6 }}>{children}</li>,
  },
  types: {
    image: ({ value }: any) => {
      if (!value?.asset) return null;
      return (
        <figure style={{ margin: "1.25rem 0" }}>
          <img src={urlFor(value)} alt={value.alt || "Article image"} style={{ width: "100%", height: "auto", borderRadius: 8 }} />
          {value.caption && (
            <figcaption style={{ color: "#6b7280", fontSize: 12, marginTop: 6 }}>{value.caption}</figcaption>
          )}
        </figure>
      );
    },
  },
};

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const data: Article | null = await client.fetch(articleBySlugQuery, { slug: params.slug });
  if (!data) return notFound();

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem" }}>
      {data.coverImage?.asset?.url && (
        <img src={data.coverImage.asset.url} alt={data.title} style={{ width: "100%", height: "auto", borderRadius: 12 }} />
      )}

      <h1 style={{ fontFamily: '"Noto Sans", system-ui, Arial, sans-serif', fontSize: 32, fontWeight: 800 }}>
        {data.title}
    </h1>

      <p style={{ marginTop: 6, color: "#344D96", fontSize: 13 }}>
        {fmtDate(data.publishedAt)}
        {data.publisher ? ` · ${data.publisher}` : ""}
        <Views slug={params.slug} initial={data.views ?? 0} />
      </p>

      {Array.isArray(data.body) && (
        <div style={{ marginTop: 16 }}>
          {/* pass components here */}
          <PortableText value={data.body} components={ptComponents} />
        </div>
      )}

      <section style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Related articles</h2>
        {!data.related || data.related.length === 0 ? (
          <p style={{ color: "#6b7280" }}>No related articles.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {data.related.map((ra) => (
              <Link
                key={ra.slug}
                href={`/articles/${ra.slug}`}
                style={{ display: "block", border: "1px solid #e5e7eb", borderRadius: 12, padding: 12, textDecoration: "none", color: "inherit" }}
              >
                {ra.coverImage?.asset?.url && (
                  <img src={ra.coverImage.asset.url} alt={ra.title} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 8 }} />
                )}
                <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>{ra.title}</h3>
                {fmtDate(ra.publishedAt) && <p style={{ fontSize: 13, color: "#4b5563", marginTop: 4 }}>{fmtDate(ra.publishedAt)}</p>}
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
