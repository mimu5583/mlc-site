import { client } from "@/sanity/lib/client";
import { latestArticlesHome, latestCoursesHome, latestReviewsHome } from "@/sanity/lib/queries";
import Hero from "@/components/Hero";
import Carousel from "@/components/Carousel";
import ArticleCard from "@/components/ArticleCard";
import CourseCardMini from "@/components/CourseCardMini";
import Reviews from "@/components/Reviews";

type A = { title:string; slug:string; coverImage?:{asset?:{url?:string}}; publishedAt?:string|null };
type C = { title:string; slug:string; heroImage?:{asset?:{url?:string}};
  level?:number|null; hours?:number|null; modules?:number|null; modality?: "in_person"|"remote"|"hybrid";
  price?: {amount?:number|null; currency?: "MNT"|"USD"}|null; };
type Review = { quote:string; author:string; role?:string|null; rating?:number|null; avatar?:{asset?:{url?:string}} };

export default async function Home() {
  const [articles, courses, reviews] = await Promise.all([
    client.fetch<A[]>(latestArticlesHome(12)),
    client.fetch<C[]>(latestCoursesHome(12)),
    client.fetch<Review[]>(latestReviewsHome(6)),
  ]);

  return (
    <main>
      <Hero />

      <section style={{ maxWidth: 1200, margin:"28px auto 0", padding:"0 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
          <h2 style={{ fontSize:22, fontWeight:800 }}>Сүүлийн нийтлэлүүд</h2>
          <a href="/articles" style={{ color:"#60a5fa", fontSize:14 }}>Бүгдийг харах →</a>
        </div>
        <Carousel>
          {articles.map((a) => <ArticleCard key={a.slug} a={a} />)}
        </Carousel>
      </section>

      <section style={{ maxWidth: 1200, margin:"28px auto 0", padding:"0 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
          <h2 style={{ fontSize:22, fontWeight:800 }}>Сүүлийн сургалтууд</h2>
          <a href="/courses" style={{ color:"#60a5fa", fontSize:14 }}>Бүгдийг харах →</a>
        </div>
        <Carousel>
          {courses.map((c) => <CourseCardMini key={c.slug} c={c} />)}
        </Carousel>
      </section>

      <Reviews items={reviews} />
    </main>
  );
}
