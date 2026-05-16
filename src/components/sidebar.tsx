import Link from 'next/link'
import { LayoutDashboard, FileText, Settings, Users, LogOut, MessageSquare } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { logout } from '@/app/actions'

export function Sidebar({ role }: { role: string }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
      <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
        <Link
          href="/dashboard"
          className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
        >
          <LayoutDashboard className="h-4 w-4 transition-all group-hover:scale-110" />
          <span className="sr-only">Dashboard</span>
        </Link>
        <Tooltip>
          <TooltipTrigger render={<Link href="/dashboard/posts" />}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8">
              <FileText className="h-5 w-5" />
              <span className="sr-only">Posts</span>
            </div>
          </TooltipTrigger>
          <TooltipContent side="right">Posts</TooltipContent>
        </Tooltip>
        {role === 'admin' && (
          <Tooltip>
            <TooltipTrigger render={<Link href="/dashboard/users" />}>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8">
                <Users className="h-5 w-5" />
                <span className="sr-only">Users</span>
              </div>
            </TooltipTrigger>
            <TooltipContent side="right">Users</TooltipContent>
          </Tooltip>
        )}
        <Tooltip>
          <TooltipTrigger render={<Link href="/dashboard/comments" />}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8">
              <MessageSquare className="h-5 w-5" />
              <span className="sr-only">Comments</span>
            </div>
          </TooltipTrigger>
          <TooltipContent side="right">Comments</TooltipContent>
        </Tooltip>
      </nav>
      <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
        <Tooltip>
          <TooltipTrigger render={<Link href="/dashboard/settings" />}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8">
              <Settings className="h-5 w-5" />
              <span className="sr-only">Settings</span>
            </div>
          </TooltipTrigger>
          <TooltipContent side="right">Settings</TooltipContent>
        </Tooltip>
        
        <form action={logout}>
          <Tooltip>
            <TooltipTrigger render={<button type="submit" />}>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-red-500 md:h-8 md:w-8">
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Log out</span>
              </div>
            </TooltipTrigger>
            <TooltipContent side="right">Log out</TooltipContent>
          </Tooltip>
        </form>
      </nav>
    </aside>
  )
}
