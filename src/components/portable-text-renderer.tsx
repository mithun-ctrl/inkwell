import { PortableText, PortableTextComponents } from '@portabletext/react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { urlForImage } from '@/sanity/lib/image'

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) {
        return null
      }
      return (
        <img
          alt={value.alt || ' '}
          loading="lazy"
          src={urlForImage(value).url()}
          className="rounded-xl"
        />
      )
    },
    youtube: ({ value }) => {
      const { url } = value
      if (!url) return null
      
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
      const match = url.match(regExp)
      const videoId = (match && match[2].length === 11) ? match[2] : null
      
      if (!videoId) return null
      
      return (
        <div className="aspect-video w-full my-8 rounded-xl overflow-hidden shadow-lg border">
          <iframe
            className="w-full h-full border-0"
            src={`https://www.youtube.com/embed/${videoId}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Embedded YouTube Video"
          />
        </div>
      )
    },
    code: ({ value }) => {
      return (
        <div className="my-6 rounded-lg overflow-hidden bg-zinc-950 dark:bg-zinc-900 border shadow-sm">
          {value.filename && (
            <div className="px-4 py-2 bg-zinc-900 dark:bg-zinc-950 border-b border-white/10 text-xs font-mono text-zinc-400">
              {value.filename}
            </div>
          )}
          <pre className="p-4 m-0 overflow-x-auto text-sm text-zinc-50">
            <code className={value.language ? `language-${value.language}` : ''}>
              {value.code}
            </code>
          </pre>
        </div>
      )
    },
    callout: ({ value }) => {
      const type = value.type || 'info'
      const styles = {
        info: 'bg-blue-500/10 border-blue-500 text-blue-900 dark:text-blue-200',
        warning: 'bg-yellow-500/10 border-yellow-500 text-yellow-900 dark:text-yellow-200',
        success: 'bg-green-500/10 border-green-500 text-green-900 dark:text-green-200',
        danger: 'bg-red-500/10 border-red-500 text-red-900 dark:text-red-200',
      }
      return (
        <div className={`p-4 my-6 border-l-4 rounded-r-lg ${styles[type as keyof typeof styles] || styles.info}`}>
          <p className="m-0 font-medium">{value.text}</p>
        </div>
      )
    }
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href || ''
      const isExternal = !href.startsWith('/') && !href.startsWith('#')
      return (
        <a 
          href={href} 
          rel={isExternal ? 'noreferrer noopener' : undefined} 
          target={isExternal ? '_blank' : undefined}
          className="text-primary underline hover:text-primary/80 transition-colors"
        >
          {children}
        </a>
      )
    },
  },
}

interface PortableTextRendererProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content: any
}

export function PortableTextRenderer({ content }: PortableTextRendererProps) {
  if (!content) return null

  // If the content is an array, it's likely Sanity Portable Text blocks
  if (Array.isArray(content)) {
    return (
      <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl">
        <PortableText value={content} components={components} />
      </div>
    )
  }

  // If the content is a string, it's likely Markdown
  if (typeof content === 'string') {
    return (
      <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
      </div>
    )
  }

  return null
}
