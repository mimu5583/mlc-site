import Link from "next/link";

const modalityLabel = (m?: string) =>
  m==="in_person" ? "In Person" : m==="remote" ? "Remote" : m==="hybrid" ? "In Person & Remote" : "";

export default function CourseCardMini({ c }: {
  c: { title:string; slug:string; heroImage?:{asset?:{url?:string}}, level?:number|null,
       hours?:number|null, modules?:number|null, modality?: "in_person"|"remote"|"hybrid",
       price?: {amount?:number|null; currency?: "MNT"|"USD"}|null }
}) {
  const price = c.price?.amount!=null && c.price?.currency
    ? (c.price.currency==="USD" ? `$${c.price.amount.toLocaleString("en-US")}`
                                : `${c.price.amount.toLocaleString("mn-MN")}₮`) : "";
  return (
    <Link href={`/courses/${c.slug}`} style={{ textDecoration:"none", color:"inherit" }}>
      <div style={{ border:"1px solid #1f2937", borderRadius:12, padding:12, background:"#e6e6e6ff",
        scrollSnapAlign:"start" }}>
        {c.heroImage?.asset?.url && (
          <img src={c.heroImage.asset.url} alt={c.title}
               style={{ width:"100%", height:140, objectFit:"cover", borderRadius:8 }} />
        )}
        <h3 style={{ fontSize:16, fontWeight:700, marginTop:10 }}>{c.title}</h3>
        <p style={{ color:"#0b0b0b", fontSize:13, marginTop:4 }}>
          {Number.isFinite(c.level) ? `Level ${c.level}` : ""}{Number.isFinite(c.level)&& (c.hours||c.modules)?" · ":""}
          {c.hours?`${c.hours}h`:""}{c.hours&&c.modules?" · ":""}{c.modules?`${c.modules} modules`:""}
          {(c.hours||c.modules) && c.modality?" · ":""}{modalityLabel(c.modality)}
        </p>
        {price && <p style={{ color:"#0b0b0b", fontSize:13, marginTop:4 }}>{price}</p>}
      </div>
    </Link>
  );
}
