"use client";
import { useEffect, useState } from "react";

export default function Views({ slug, initial = 0 }: { slug: string; initial?: number }) {
  const [v, setV] = useState(initial);
  useEffect(() => {
    fetch(`/api/articles/${encodeURIComponent(slug)}/view`, { method: "POST" })
      .then(r => r.json())
      .then(d => typeof d.views === "number" && setV(d.views))
      .catch(() => {});
  }, [slug]);
  return <>{` · ${v} views`}</>;
}
