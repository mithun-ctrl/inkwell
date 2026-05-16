import Link from 'next/link'
import { Button, buttonVariants } from './ui/button'
import { ModeToggle } from './mode-toggle'
import { PenTool } from 'lucide-react'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <PenTool className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl tracking-tight">Inkwell</span>
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          <Link href="/blog" className="text-sm font-medium hover:text-primary transition-colors">Blog</Link>
          <Link href="/categories" className="text-sm font-medium hover:text-primary transition-colors">Categories</Link>
          <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
        </div>
        <div className="flex items-center space-x-4">
          <ModeToggle />
        </div>
      </div>
    </nav>
  )
}
