import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";


type Money = { amount?: number | null; currency?: "MNT" | "USD" };

type RelatedCourse = {
  title: string;
  slug: string;
  heroImage?: { asset?: { url?: string } };
  price?: Money | null;
};

const formatPrice = (p: Money | null | undefined): string => {
  if (!p || p.amount == null || !p.currency) return "";
  return p.currency === "USD"
    ? `$${p.amount.toLocaleString("en-US")}`
    : `${p.amount.toLocaleString("mn-MN")}₮`;
};

const formatDate = (iso?: string|null) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { year:"numeric", month:"short", day:"numeric" }) : "";

const ptComponents = {
    block: {
        normal: ({ children }: any) => (
            <p style={{ marginTop: 12, color: "#4b5563", lineHeight: 1.7 }}>{children}</p>
        ),
    },
    list: {
        bullet: ({ children }: any) => (
            <ul style={{ paddingLeft: "1.25rem", marginTop: 8, color: "#4b5563", listStyle: "disc" }}>
                {children}
            </ul>
        ),
        number: ({ children }: any) => (
            <ol style={{ paddingLeft: "1.25rem", marginTop: 8, color: "#4b5563", listStyle: "decimal" }}>
                {children}
            </ol>
        ),
    },
    listItem: {
        bullet: ({ children }: any) => <li style={{ marginTop: 6 }}>{children}</li>,
        number: ({ children }: any) => <li style={{ marginTop: 6 }}>{children}</li>,
    },
};

const query = groq`*[_type=="course" && slug.current==$slug][0]{
  title, description,
  heroImage{asset->{url}}, brochure{asset->{url}},
  level, hours, modules, modality,
  price{amount, currency},
  startDate,

  // normalize this course's tags
  "tagsNorm": array::unique(
    (coalesce(tags, [])[]){ "t": lower(string(coalesce(@->title, @.title, @.label, @.name, @))) }.t
  ),

  // curated first, else auto by overlapping tags
  "related": select(
    count(relatedCourses) > 0 =>
      relatedCourses[]->{
        title, "slug": slug.current, heroImage{asset->{url}}, price{amount, currency}
      },
    *[_type=="course" && slug.current!=$slug && count((coalesce(tags, [])[])[
        lower(string(coalesce(@->title, @.title, @.label, @.name, @))) in ^.tagsNorm
      ]) > 0]
      | order(_updatedAt desc)[0...6]{
        title, "slug": slug.current, heroImage{asset->{url}}, price{amount, currency}
      }
  )
}`;

type Course = {
    title: string;
    description?: any;
    heroImage?: { asset?: { url?: string } };
    brochure?: { asset?: { url?: string } };
    level?: number | null;
    hours?: number;
    modules?: number;
    modality?: "in_person" | "remote" | "hybrid";
    price?: Money | null;
    related?: RelatedCourse[];
    startDate?: string | null;
};

const modalityLabel = (m?: string) =>
    m === "in_person" ? "In Person" :
        m === "remote" ? "Remote" :
            m === "hybrid" ? "In Person & Remote" : "";

export default async function CoursePage({ params }: { params: { slug: string } }) {
    const data: Course | null = await client.fetch(query, { slug: params.slug });
    if (!data) return notFound();

    return (
        <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem" }}>
            <section style={{ display: "grid", gap: 24, gridTemplateColumns: "1.6fr 1fr", alignItems: "start" }}>

                {/* Hero Image */}
                <div style={{ borderRadius: 16, overflow: "hidden" }}>
                    {data.heroImage?.asset?.url && (
                        <img
                            src={data.heroImage.asset.url}
                            alt={data.title}
                            // Fill column width, keep aspect ratio, no cropping, no fixed height
                            style={{
                                display: "block",
                                width: "100%",
                                height: "auto",
                            }}
                        />
                    )}
                </div>

                <div>
                    <h1 style={{ fontSize: 32, fontWeight: 800 }}>{data.title}</h1>
                    {formatPrice(data.price) && (
                        <h2 style={{ marginTop: 8, fontWeight: 800, fontSize: 24 }}>{formatPrice(data.price)}</h2>
                    )}
                    {formatDate(data.startDate) && (
                        <h3 style={{ marginTop: 6, color: "#374151" }}>Starts {formatDate(data.startDate)}</h3>
                    )}
                    {/* Description */}
                    {Array.isArray((data as any).description) ? (
                        <div style={{ marginTop: 12 }}>
                            <PortableText value={(data as any).description} components={ptComponents} />
                        </div>
                    ) : data.description ? (
                        // Fallback if some old docs still have a plain string
                        <p style={{ color: "#4b5563", marginTop: 12, whiteSpace: "pre-line" }}>
                            {data.description as unknown as string}
                        </p>
                    ) : null}
                    <p style={{ color: "#6b7280", marginTop: 8 }}>
                        {data.level !== undefined ? `Level ${data.level}` : ""}
                        {data.level && (data.hours || data.modules) ? " - " : ""}
                        {data.hours ? `${data.hours} Hours` : ""}
                        {data.hours && data.modules ? " - " : ""}
                        {data.modules ? `${data.modules} Modules` : ""}
                        {(data.hours || data.modules) && data.modality ? " - " : ""}
                        {modalityLabel(data.modality)}
                    </p>
                    <button
                        style={{
                            marginTop: 16,
                            padding: "12px 18px",
                            borderRadius: 12,
                            background: "#2563eb",
                            color: "#fff",
                            border: "none",
                            cursor: "pointer",
                        }}
                    >
                        Enroll
                    </button>
                </div>
            </section>

            {/* Brochure */}
            {data.brochure?.asset?.url && (
                <section style={{ marginTop: 32 }}>
                    <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Brochure (PDF)</h2>

                    <div
                        style={{
                            maxWidth: 920,          // limit width so it is not too wide
                            margin: "0 auto",       // center
                            background: "#f9fafb",
                            border: "1px solid #e5e7eb",
                            borderRadius: 12,
                            padding: 12,
                        }}
                    >
                        {/* responsive height: up to 90% of viewport, capped at 1000px */}
                        <div style={{ height: "min(90vh, 1000px)" }}>
                            <object
                                data={data.brochure.asset.url}
                                type="application/pdf"
                                width="100%"
                                height="100%"
                            >
                                <a href={data.brochure.asset.url} target="_blank" rel="noreferrer">
                                    Download PDF
                                </a>
                            </object>
                        </div>
                    </div>
                </section>

                
            )}

            {/* Related courses */}
            <section style={{ marginTop: 40 }}>
                <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Related courses</h2>

                {(!data.related || data.related.length === 0) ? (
                    <p style={{ color: "#6b7280" }}>No related courses yet.</p>
                ) : (
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px,1fr))", gap:16 }}>
                    {(data.related ?? []).map((rc) => (
                        <a key={rc.slug} href={`/courses/${rc.slug}`} style={{ display:"block", border:"1px solid #e5e7eb", borderRadius:12, padding:12, textDecoration:"none", color:"inherit" }}>
                        {rc.heroImage?.asset?.url && (
                            <img src={rc.heroImage.asset.url} alt={rc.title} style={{ width:"100%", height:120, objectFit:"cover", borderRadius:8 }} />
                        )}
                        <h3 style={{ fontSize:16, fontWeight:600, marginTop:8 }}>{rc.title}</h3>
                        {formatPrice(rc.price) && <p style={{ fontSize:13, color:"#4b5563", marginTop:4 }}>{formatPrice(rc.price)}</p>}
                        </a>
                    ))}
                    </div>
                )}
            </section>
        </main>
    );
}
