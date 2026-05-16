import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Activity, BookOpen, Clock, FileText } from 'lucide-react'
import { client } from '@/sanity/lib/client'
import { auth } from '@/../auth'
import Link from 'next/link'

export default async function Dashboard() {
  const session = await auth()
  
  let query = `*[_type == "post" && author._ref == $userId] | order(publishedAt desc) {
    _id,
    title,
    slug,
    publishedAt,
    "views": coalesce(views, 0)
  }`
  
  if (session?.user?.role === 'admin') {
    query = `*[_type == "post"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      publishedAt,
      "views": coalesce(views, 0)
    }`
  }

  const posts = await client.fetch(query, { userId: session?.user?.id })
  
  const totalPosts = posts.length
  const totalViews = posts.reduce((sum: number, post: any) => sum + post.views, 0)
  const recentPosts = posts.slice(0, 5)

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Dashboard Overview</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card x-chunk="dashboard-01-chunk-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPosts}</div>
            <p className="text-xs text-muted-foreground">
              Published articles
            </p>
          </CardContent>
        </Card>
        <Card x-chunk="dashboard-01-chunk-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalViews}</div>
            <p className="text-xs text-muted-foreground">
              Across all posts
            </p>
          </CardContent>
        </Card>
        <Card x-chunk="dashboard-01-chunk-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Author Status</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold capitalize">{session?.user?.role || 'Author'}</div>
            <p className="text-xs text-muted-foreground">
              Your account role
            </p>
          </CardContent>
        </Card>
        <Card x-chunk="dashboard-01-chunk-3">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentPosts.length}</div>
            <p className="text-xs text-muted-foreground">
              Latest publications
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-3" x-chunk="dashboard-01-chunk-4">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Posts</CardTitle>
              <CardDescription>
                Recent content published on your blog.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {recentPosts.length === 0 ? (
              <div className="text-sm text-muted-foreground py-10 text-center">No recent posts</div>
            ) : (
              <div className="space-y-4">
                {recentPosts.map((post: any) => (
                  <div key={post._id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div>
                      <h3 className="font-semibold text-lg hover:underline">
                        <Link href={`/blog/${post.slug?.current}`}>{post.title}</Link>
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : 'Draft'}
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {post.views || 0} views
                    </div>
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

