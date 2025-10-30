import { groq } from "next-sanity";

//COURSES

export const allCoursesQuery = groq`*[_type == "course"]{
  title,
  "slug": slug.current,
  heroImage{ asset->{url} },
  level,
  hours,
  modules,
  modality,
  price{amount, currency}
} | order(title asc)`;

// Base projection reused in all list queries (no "tags" returned to UI)
const courseCardProjection = groq`{
  title,
  "slug": slug.current,
  heroImage{ asset->{ url } },
  level,
  hours,
  modules,
  modality,
  price{amount, currency}
}`;

// 1) All courses, sorted by level then title
export const allCoursesSortedQuery = `*[_type == "course"]
| order(_createdAt desc){
title,
"slug": slug.current,
heroImage{asset->{url}},
level,
hours,
modules,
modality,
price{amount, currency}
}`;

// 2) Filter by a single tag (?tag=java)
export const coursesByTagQuery = `*[_type == "course" && lower($tag) in lower(tags[])]
| order(_createdAt desc){
title,
"slug": slug.current,
heroImage{asset->{url}},
level,
hours,
modules,
modality,
price{amount, currency}
}`;

// 3a) Filter by ANY of multiple tags (?tags=java,evening)
export const coursesByAnyTagsQuery = `*[_type == "course" && count((tags[])[lower(@) in $tags]) > 0]
| order(_createdAt desc){
title,
"slug": slug.current,
heroImage{asset->{url}},
level,
hours,
modules,
modality,
price{amount, currency}
}`;

// 3b) Filter by ALL tags (?tags=java,evening) — course must include every tag
export const coursesByAllTagsQuery = `*[_type == "course" && count($tags) == count($tags[lower(@) in lower(^.tags)])]
| order(_createdAt desc){
title,
"slug": slug.current,
heroImage{asset->{url}},
level,
hours,
modules,
modality,
price{amount, currency}
}`;

// Detail page (unchanged except sorted fields not needed here)
export const courseBySlug = groq`
*[_type == "course" && slug.current == $slug][0]{
  title,
  description,
  heroImage{ asset->{ url } },
  brochure{ asset->{ url } },
  level,
  hours,
  modules,
  modality,
  price{amount, currency}
}`;

//ARTICLES

export const articleTagsQuery = `array::unique(*[_type=="article" && defined(tags)].tags[]) | order(@ asc)`;

export const articlesListQuery = (order: string) => `
*[_type=="article"
  && (!defined($tag) || lower($tag) in lower(coalesce(tags, [])))
  && (!defined($q) || title match $q)
]
| order(${order})[0...200]{
  title,
  "slug": slug.current,
  coverImage{asset->{url}},
  publishedAt,
  publisher,
  views,
  tags
}`;

export const articleBySlugQuery = `*[_type=="article" && slug.current==$slug][0]{
  title,
  coverImage{asset->{url}},
  publishedAt,
  publisher,
  views,
  tags,
  body,
  "related": select(
    count(relatedArticles) > 0 => relatedArticles[]->{
      title, "slug": slug.current, coverImage{asset->{url}}, publishedAt
    },
    *[_type=="article" && slug.current!=$slug && count((coalesce(tags, [])[])[lower(@) in lower(^.tags)]) > 0]
      | order(_updatedAt desc)[0...6]{
        title, "slug": slug.current, coverImage{asset->{url}}, publishedAt
      }
  )
}`;

//LANDING PAGE
export const latestArticlesHome = (n = 12) => `
*[_type=="article"]
| order(defined(publishedAt) desc, publishedAt desc, _createdAt desc)[0...${n}]{
  title, "slug": slug.current, coverImage{asset->{url}}, publishedAt
}`;


export const latestCoursesHome = (n=12) => `
*[_type=="course"] | order(_updatedAt desc)[0...${n}]{
  title, "slug": slug.current, heroImage{asset->{url}},
  level, hours, modules, modality, price{amount, currency}
}`;

//REVIEWS
export const latestReviewsHome = (n = 6) => `
*[_type=="review" && coalesce(featured, true) == true]
| order(defined(order) desc, order asc, publishedAt desc, _createdAt desc)[0...${n}]{
  quote, author, role, rating,
  avatar{asset->{url}, alt}
}`;