import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { Home, Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <div className="space-y-6 max-w-md animate-in fade-in zoom-in duration-500">
        <h1 className="text-8xl md:text-9xl font-extrabold tracking-tighter text-primary">OOPS!</h1>
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">The Page you are looking for can't be found!</h2>
          <p className="text-muted-foreground">
            It looks like this page has gone missing or never existed in the first place.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link href="/" className={buttonVariants({ size: "lg", className: "w-full sm:w-auto" })}>
            <Home className="mr-2 h-4 w-4" /> Go Home
          </Link>
          <Link href="/blog" className={buttonVariants({ variant: "outline", size: "lg", className: "w-full sm:w-auto" })}>
            <Compass className="mr-2 h-4 w-4" /> Explore Posts
          </Link>
        </div>
      </div>
    </div>
  )
}
