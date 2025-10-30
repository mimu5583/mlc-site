export default function Hero() {
  return (
    <section style={{ maxWidth: 1200, margin: "24px auto 0", padding: "0 20px",
      display:"grid", gridTemplateColumns:"1.2fr .8fr", gap:24, alignItems:"center" }}>
      <div>
        <h1 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.15 }}>
          Таны карьерыг урагшлуулах ур чадварыг хөгжүүл
        </h1>
        <p style={{ marginTop: 10, color:"#9ca3af" }}>
          Манай олон жилийн туршлагатай багш нараас чиглэл авч, ирээдүйд тань хэрэгтэй чухал ур чадвараа хөгжүүлээрэй
        </p>
        <div style={{ display:"flex", gap:12, marginTop:16 }}>
          <a href="/courses" style={{ background:"#2563eb", padding:"10px 14px", borderRadius:10 }}>Сургалт</a>
          <a href="/articles" style={{ border:"1px solid #334155", padding:"10px 14px", borderRadius:10 }}>Мэдлэг</a>
        </div>
      </div>

      <div style={{ display:"flex", justifyContent:"center" }}>
        <div style={{
          width: 420, height: 420, borderRadius: "50%",
          overflow: "hidden", border: "8px solid #0b0b0b", boxShadow:"0 0 0 1px #1f2937"
        }}>
          <img src="/hero.jpg" alt="MLC hero" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        </div>
      </div>
    </section>
  );
}
