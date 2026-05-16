import { groq } from 'next-sanity'

export const userByEmailQuery = groq`
  *[_type == "user" && email == $email][0] {
    _id,
    name,
    email,
    password,
    image,
    role
  }
`

export const allPostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    mainImage,
    publishedAt,
    author->{name, image, slug},
    categories[]->{title, slug},
    tags[]->{title, slug}
  }
`

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    body,
    excerpt,
    mainImage,
    publishedAt,
    author->{name, image, bio, socialLinks},
    categories[]->{title, slug},
    tags[]->{title, slug},
    seoTitle,
    seoDescription
  }
`

export const trendingPostsQuery = groq`
  *[_type == "post"] | order(views desc)[0...5] {
    _id,
    title,
    slug,
    mainImage,
    publishedAt,
    author->{name, image}
  }
`
