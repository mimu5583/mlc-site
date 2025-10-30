import { NextResponse } from "next/server";
import { writeClient } from "@/sanity/lib/writeClient";
import { groq } from "next-sanity";

const docQuery = groq`*[_type=="article" && slug.current==$slug][0]{ _id, views }`;

export async function POST(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const { slug } = params;
  const doc = await writeClient.fetch<{ _id: string; views?: number }>(docQuery, { slug });
  if (!doc?._id) return NextResponse.json({ error: "not found" }, { status: 404 });

  const patch = writeClient.patch(doc._id).setIfMissing({ views: 0 }).inc({ views: 1 });
  const res = await writeClient
    .transaction().patch(patch).commit({ visibility: "async" });

  const newViews = (doc.views ?? 0) + 1;
  return NextResponse.json({ views: newViews, txId: res.transactionId });
}
