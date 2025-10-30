import Link from "next/link";

export default function ArticleCard({ a }: {
  a: { title:string; slug:string; coverImage?:{asset?:{url?:string}}, publishedAt?:string|null }
}) {
  const dt = a.publishedAt ? new Date(a.publishedAt).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}) : "";
  return (
    <Link href={`/articles/${a.slug}`} style={{ textDecoration:"none", color:"inherit" }}>
      <div style={{ border:"1px solid #1f2937", borderRadius:12, padding:12, background:"#e6e6e6ff",
        scrollSnapAlign:"start" }}>
        {a.coverImage?.asset?.url && (
          <img src={a.coverImage.asset.url} alt={a.title}
               style={{ width:"100%", height:140, objectFit:"cover", borderRadius:8 }} />
        )}
        <h3 style={{ fontSize:16, fontWeight:700, marginTop:10 }}>{a.title}</h3>
        {dt && <p style={{ color:"#0b0b0b", fontSize:13, marginTop:4 }}>{dt}</p>}
        <div style={{ color:"#60a5fa", fontSize:13, marginTop:8 }}>View more →</div>
      </div>
    </Link>
  );
}
