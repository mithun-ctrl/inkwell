import { buttonVariants } from '@/components/ui/button'
import { ArrowRight, BookOpen } from 'lucide-react'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { allPostsQuery } from '@/sanity/lib/queries'
import { urlForImage } from '@/sanity/lib/image'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const posts = await client.fetch(allPostsQuery)
  const latestPost = posts[0]
  const remainingPosts = posts.slice(1)

  return (
    <div className="flex flex-col items-center justify-center">
      {!latestPost ? (
        <section className="w-full py-24 flex flex-col items-center justify-center text-center px-4 bg-gradient-to-b from-background to-muted/50">
           <h1 className="text-4xl font-bold">Welcome to My Blog</h1>
           <p className="text-muted-foreground mt-4">No posts published yet. Check back soon!</p>
        </section>
      ) : (
        <>
          {/* Latest Blog Post Hero Section */}
          <section className="w-full py-16 md:py-24 px-4 bg-gradient-to-b from-background to-muted/50 border-b">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
              {latestPost.mainImage && (
                <Link href={`/blog/${latestPost.slug?.current || '#'}`} className="block relative w-full h-64 md:h-[400px] overflow-hidden rounded-xl group">
                  <img
                    src={urlForImage(latestPost.mainImage)?.url() || ''}
                    alt={latestPost.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
              )}
              <div className="space-y-6">
                {latestPost.categories && latestPost.categories.length > 0 && (
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wider">
                    {latestPost.categories[0].title}
                  </span>
                )}
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight hover:text-primary transition-colors leading-tight">
                  <Link href={`/blog/${latestPost.slug?.current || '#'}`}>{latestPost.title}</Link>
                </h1>
                <p className="text-xl text-muted-foreground line-clamp-3">
                  {latestPost.excerpt || 'Read the latest updates and insights from my personal blog.'}
                </p>
                
                <div className="flex items-center space-x-4 pt-4">
                  {latestPost.author?.image ? (
                    <img
                      src={urlForImage(latestPost.author.image)?.url() || ''}
                      alt={latestPost.author.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center text-sm font-bold uppercase">
                      {latestPost.author?.name?.slice(0, 2) || '?'}
                    </div>
                  )}
                  <div className="space-y-1">
                    <p className="text-base font-semibold leading-none">{latestPost.author?.name || 'Anonymous'}</p>
                    <p className="text-sm text-muted-foreground">
                      {latestPost.publishedAt ? new Date(latestPost.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Draft'}
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <Link href={`/blog/${latestPost.slug?.current || '#'}`} className={buttonVariants({ size: "lg" })}>
                    Read Article <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Remaining Articles Section */}
          <section className="w-full py-16 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold tracking-tight">Recent Posts</h2>
              <Link href="/blog" className={buttonVariants({ variant: "ghost" })}>View all</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {remainingPosts.length === 0 ? (
                <p className="text-muted-foreground col-span-3 py-10">No other posts have been published yet.</p>
              ) : (
                remainingPosts.map((post: any) => (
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
                      <div className="flex items-center space-x-4 pt-4 mt-auto border-t">
                        {post.author?.image ? (
                          <img
                            src={urlForImage(post.author.image)?.url() || ''}
                            alt={post.author.name}
                            className="h-8 w-8 rounded-full object-cover mt-4"
                          />
                        ) : (
                          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold uppercase mt-4">
                            {post.author?.name?.slice(0, 2) || '?'}
                          </div>
                        )}
                        <div className="space-y-1 mt-4">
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
          </section>
        </>
      )}
    </div>
  )
}
