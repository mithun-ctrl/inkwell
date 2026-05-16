import { client } from '@/sanity/lib/client'
import { allPostsQuery } from '@/sanity/lib/queries'
import { urlForImage } from '@/sanity/lib/image'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function BlogPage() {
  const posts = await client.fetch(allPostsQuery)

  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">Latest Posts</h1>
        <p className="text-xl text-muted-foreground">Read our latest articles, tutorials, and insights.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.length === 0 ? (
          <p className="text-muted-foreground">No posts have been published yet.</p>
        ) : (
          posts.map((post: any) => (
            <Link href={`/blog/${post.slug?.current || '#'}`} key={post._id} className="flex flex-col group overflow-hidden rounded-lg border bg-card text-card-foreground transition-all">
              <div className="h-48 bg-muted w-full relative overflow-hidden">
                {post.mainImage ? (
                  <img
                    src={urlForImage(post.mainImage)?.url() || ''}
                    alt={post.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-r from-muted/50 to-muted" />
                )}
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  {post.categories && post.categories.length > 0 && (
                    <div className="text-sm font-medium text-primary">
                      {post.categories[0].title}
                    </div>
                  )}
                  <h3 className="text-xl font-bold leading-tight group-hover:underline">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center space-x-4 pt-4">
                  {post.author?.image ? (
                    <img
                      src={urlForImage(post.author.image)?.url() || ''}
                      alt={post.author.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-xs font-bold uppercase">
                      {post.author?.name?.slice(0, 2) || '?'}
                    </div>
                  )}
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{post.author?.name || 'Anonymous'}</p>
                    <p className="text-xs text-muted-foreground">
                      {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Draft'}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
