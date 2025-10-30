type Review = {
  quote: string;
  author: string;
  role?: string | null;
  rating?: number | null;
  avatar?: { asset?: { url?: string }; alt?: string };
};

const Stars = ({ n = 0 }: { n?: number | null }) => {
  const v = Math.max(0, Math.min(5, n ?? 0));
  return (
    <div style={{ fontSize: 14, color: "#f59e0b", letterSpacing: 1 }}>
      {"★".repeat(v)}{"☆".repeat(5 - v)}
    </div>
  );
};

export default function Reviews({ items }: { items: Review[] }) {
  return (
    <section style={{ maxWidth: 1200, margin: "34px auto", padding: "0 20px" }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 12 }}>
        Суралцангаа амьдралаа өөрчилсөн бусадтай нэгдээрэй
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 14 }}>
        {items.map((t, i) => (
          <div key={i} style={{ border: "1px solid #e5e7eb", borderRadius: 14, padding: 16, background: "#e6e6e6ff" }}>
            {typeof t.rating === "number" && <Stars n={t.rating} />}
            <p style={{ fontWeight: 700, marginTop: 6 }}>{t.quote}</p>

            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12, color: "#6b7280" }}>
              {t.avatar?.asset?.url && (
                <img
                  src={t.avatar.asset.url}
                  alt={t.avatar.alt || t.author}
                  style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover", border: "1px solid #e5e7eb" }}
                />
              )}
              <div>
                <div style={{ color: "#111827", fontWeight: 600 }}>{t.author}</div>
                {t.role && <div style={{ fontSize: 13 }}>{t.role}</div>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
