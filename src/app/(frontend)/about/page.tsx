export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-8">About Inkwell</h1>
      <div className="prose dark:prose-invert max-w-none">
        <p className="text-xl text-muted-foreground mb-6">
          Inkwell is a modern, premium publishing platform designed for writers, creators, and brands.
        </p>
        <p className="mb-4">
          Our mission is to provide an elegant, fast, and secure environment for publishing content on the web. Built with cutting-edge technologies like Next.js and Sanity CMS, Inkwell delivers unparalleled performance and a delightful user experience.
        </p>
        <h2 className="text-2xl font-bold mt-10 mb-4">Why we built this</h2>
        <p className="mb-4">
          We believe that writing should be frictionless and reading should be a pleasure. By combining a beautiful interface with powerful backend tools, we empower creators to focus on what matters most: their content.
        </p>
      </div>
    </div>
  )
}
