import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { buttonVariants } from '@/components/ui/button'
import { PlusCircle } from 'lucide-react'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { auth } from '@/../auth'

export default async function PostsPage() {
  const session = await auth()
  
  let query = `*[_type == "post" && author._ref == $userId] | order(publishedAt desc)`
  if (session?.user?.role === 'admin') {
    query = `*[_type == "post"] | order(publishedAt desc)`
  }

  const posts = await client.fetch(query, { userId: session?.user?.id })

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">
          {session?.user?.role === 'admin' ? 'All Posts (Admin)' : 'My Posts'}
        </h1>
        <Link href="/studio" className={buttonVariants({ variant: "default" })}>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Post
        </Link>
      </div>
      <div className="grid gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Published Content</CardTitle>
            <CardDescription>Manage your blog posts here.</CardDescription>
          </CardHeader>
          <CardContent>
            {posts.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground text-sm">
                You haven't written any posts yet. Head over to the Sanity Studio to create one!
              </div>
            ) : (
              <div className="space-y-4">
                {posts.map((post: any) => (
                  <div key={post._id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div>
                      <h3 className="font-semibold text-lg hover:underline">
                        <Link href={`/blog/${post.slug?.current}`}>{post.title}</Link>
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : 'Draft'}
                      </p>
                    </div>
                    <Link href={`/studio/desk/post;${post._id}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
                      Edit
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  )
}
