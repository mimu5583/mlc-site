import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Бидний Тухай · MLC Training" };

export default function AboutPage() {
  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 20px" }}>
      {/* Intro heading */}
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 16 }}>Товч Танилцуулга</h1>

      {/* Company intro + MLC BS image */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr .8fr",
          gap: 24,
          alignItems: "start",
          marginBottom: 36,
        }}
      >
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 10 }}>ЭмЭлСи Трейнинг ХХК</h2>
          <p style={{ color: "#4b5563", lineHeight: 1.8 }}>
            “Эм Эл Си Трейнинг” ХХК (Mongolian Learning Corporation Training) нь хувь хүн болон
            байгууллагуудад насан туршийн сурч боловсрох түнш, сургалт хөгжил, менежментийн зөвлөх
            үйлчилгээ үзүүлэгч үндэсний компани юм. Бид дижитал хувьслын үедээс бий болж буй ажлын
            байрны хурдтай өөрчлөгдөж буй орчинд байгууллага, хувь хүний сургалтуудыг хэрэгцээт
            хөтөлбөр, суурь чадвар болон бизнесийн ур чадвар олгох, ур чадварыг өргөжүүлж, шинэ үр
            өгөөж гаргахад чиглэнэ.
          </p>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <Image
            src="/mlc-business-school.png" // ⬅ place this in /public
            alt="MLC Business School"
            width={520}
            height={520}
            style={{ width: "100%", height: "auto", borderRadius: 12, objectFit: "cover" }}
            priority
          />
        </div>
      </section>

      {/* Partner section: SoftUni */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: ".8fr 1.4fr",
          gap: 24,
          alignItems: "start",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Image
            src="/softuni-logo.png" // ⬅ place this in /public
            alt="SoftUni Global"
            width={420}
            height={200}
            style={{ width: "100%", height: "auto", objectFit: "contain" }}
          />
        </div>

        <div>
          <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Soft University Global</h3>
          <p style={{ color: "#4b5563", lineHeight: 1.8 }}>
            SoftUni нь Европдоо программ хангамжийн сургалтаар тэргүүлэгч институтүүдийн нэг юм.
            Болгар улс болон сүүлийн жилүүдэд мэдээллийн технологийн дэлхийн хөдлөмөригт оролцож,
            эх орноосоо нэвтрүүлж буй салбарын гадны зах зээл, ур чадвар, бодлогын хандлагыг харгалзан
            сургалтын хөтөлбөрүүдээ чиглүүлэн хөгжүүлж ирсэн. МLC-ийн салбараар шууд хэрэгжүүлж,
            SoftUni зэрэг олон улсын институтуудтай хамтран ажиллаж байна.
          </p>
        </div>
      </section>
    </main>
  );
}
