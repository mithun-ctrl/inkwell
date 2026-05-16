import { client } from '@/sanity/lib/client'
import Link from 'next/link'

export default async function CategoriesPage() {
  const categories = await client.fetch(`*[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    description
  }`)

  return (
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">Browse by Category</h1>
        <p className="text-xl text-muted-foreground">Find articles organized by topic.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.length === 0 ? (
          <p className="text-muted-foreground col-span-full text-center py-10">No categories found.</p>
        ) : (
          categories.map((category: any) => (
            <Link href={`/blog?category=${category.slug?.current || ''}`} key={category._id} className="flex flex-col items-center justify-center p-8 rounded-lg border bg-card text-card-foreground transition-all hover:border-primary cursor-pointer text-center">
              <h2 className="text-lg font-bold mb-2">{category.title}</h2>
              {category.description && (
                <p className="text-xs text-muted-foreground line-clamp-2">{category.description}</p>
              )}
            </Link>
          ))
        )}
      </div>
    </div>
  )
}

