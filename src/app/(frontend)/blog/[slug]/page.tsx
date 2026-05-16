import { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { postBySlugQuery } from '@/sanity/lib/queries'
import { urlForImage } from '@/sanity/lib/image'
import { PortableText } from '@portabletext/react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { ShareButtons } from '@/components/share-buttons'

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const post = await client.fetch(postBySlugQuery, { slug: params.slug })

  if (!post) return {}

  // Optimize social preview image to 1200x630
  const imageUrl = post.mainImage 
    ? urlForImage(post.mainImage)?.width(1200).height(630).url() 
    : undefined

  const title = post.seoTitle || post.title
  const description = post.seoDescription || post.excerpt || `Read ${post.title} on Inkwell`
  const authorName = post.author?.name || 'Anonymous'

  return {
    title: title,
    description: description,
    authors: [{ name: authorName }],
    openGraph: {
      title: title,
      description: description,
      type: 'article',
      publishedTime: post.publishedAt,
      url: `/blog/${post.slug.current}`,
      authors: [authorName],
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: title }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: description,
      creator: authorName,
      images: imageUrl ? [imageUrl] : [],
    },
  }
}

export default async function BlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const post = await client.fetch(postBySlugQuery, { slug: params.slug })

  if (!post) {
    return notFound()
  }

  // JSON-LD Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.seoTitle || post.title,
    image: post.mainImage ? urlForImage(post.mainImage)?.url() : undefined,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author?.name || 'Anonymous',
    },
    description: post.seoDescription || post.excerpt,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="mb-8">
        <Link href="/blog" className={buttonVariants({ variant: "ghost", className: "-ml-4 mb-4" })}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
        </Link>
        <div className="flex items-center space-x-2 text-sm text-primary mb-4">
          {post.categories?.map((cat: any) => (
            <span key={cat.slug?.current} className="bg-primary/10 px-2 py-1 rounded-full">
              {cat.title}
            </span>
          ))}
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
          {post.title}
        </h1>
        <div className="flex items-center space-x-4 border-b pb-8 mb-8">
          {post.author?.image ? (
            <img
              src={urlForImage(post.author.image)?.url() || ''}
              alt={post.author.name}
              className="h-12 w-12 rounded-full object-cover"
            />
          ) : (
            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center text-sm font-bold uppercase">
              {post.author?.name?.slice(0, 2) || '?'}
            </div>
          )}
          <div>
            <p className="font-semibold text-lg leading-none">{post.author?.name || 'Anonymous'}</p>
            <p className="text-sm text-muted-foreground">
              {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Draft'}
            </p>
          </div>
        </div>
      </div>

      {post.mainImage && (
        <div className="relative w-full h-[400px] mb-12 rounded-xl overflow-hidden">
          <img
            src={urlForImage(post.mainImage)?.url() || ''}
            alt={post.title}
            className="object-cover w-full h-full"
          />
        </div>
      )}

      <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary">
        <PortableText value={post.body} />
      </div>

      <ShareButtons title={post.title} />
    </article>
    </>
  )
}
