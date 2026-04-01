"use client"

import { motion, useScroll, useSpring } from "motion/react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { use } from "react"

// Mock data fetching function
const getPostBySlug = (slug: string) => {
  return {
    title: "The Future of Web Development with Next.js",
    description: "Explore the latest features in Next.js 15 and how they are changing the way we build web applications.",
    date: "April 1, 2026",
    readTime: "5 min read",
    category: "Technology",
    image: "https://picsum.photos/seed/tech1/1200/600",
    content: `
      <p>Next.js has been at the forefront of React development for years, and with the latest releases, it continues to push the boundaries of what's possible on the web. In this article, we'll explore some of the most exciting features that are shaping the future of web development.</p>
      
      <h2>Server Components: A Paradigm Shift</h2>
      <p>React Server Components (RSC) represent a fundamental shift in how we think about building React applications. By rendering components on the server and sending only the resulting HTML and minimal JavaScript to the client, we can significantly reduce the bundle size and improve load times.</p>
      
      <p>This means faster time-to-interactive, better SEO, and a smoother experience for users, especially those on slower networks or devices.</p>
      
      <blockquote>"Server Components allow us to build rich, interactive applications without the heavy JavaScript payload."</blockquote>
      
      <h2>The App Router: Simplified Routing</h2>
      <p>The App Router, introduced in Next.js 13 and refined in subsequent versions, provides a more intuitive and powerful way to handle routing. With nested layouts, loading states, and error handling built-in, building complex UIs has never been easier.</p>
      
      <h3>Key Benefits of the App Router:</h3>
      <ul>
        <li><strong>Nested Layouts:</strong> Share UI across multiple routes without re-rendering.</li>
        <li><strong>Streaming:</strong> Progressively render UI as data becomes available.</li>
        <li><strong>Server Actions:</strong> Handle form submissions and data mutations directly on the server.</li>
      </ul>
      
      <h2>Enhanced Image Optimization</h2>
      <p>The <code>next/image</code> component continues to evolve, offering better performance and developer experience. With automatic format selection, lazy loading, and responsive sizing, delivering high-quality images without sacrificing performance is easier than ever.</p>
      
      <h2>Conclusion</h2>
      <p>The future of web development is bright, and Next.js is leading the charge. By embracing Server Components, the App Router, and other innovative features, developers can build faster, more accessible, and more engaging web applications.</p>
    `,
    author: {
      name: "Jane Doe",
      avatar: "https://picsum.photos/seed/jane/100/100",
      role: "Senior Frontend Engineer",
    }
  }
}

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const post = getPostBySlug(slug)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <article className="relative min-h-screen pb-20">
      {/* Reading progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
        style={{ scaleX }}
      />

      <div className="container mx-auto max-w-4xl px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button asChild variant="ghost" className="mb-8 -ml-4 text-muted-foreground hover:text-foreground">
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to blog
            </Link>
          </Button>

          <div className="flex items-center gap-4 mb-6">
            <Badge variant="secondary">{post.category}</Badge>
            <div className="flex items-center text-sm text-muted-foreground font-mono">
              <Calendar className="mr-1 h-3 w-3" /> {post.date}
            </div>
            <div className="flex items-center text-sm text-muted-foreground font-mono">
              <Clock className="mr-1 h-3 w-3" /> {post.readTime}
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 font-display leading-tight">
            {post.title}
          </h1>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            {post.description}
          </p>

          <div className="flex items-center justify-between py-6 border-y mb-12">
            <div className="flex items-center gap-4">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={48}
                height={48}
                className="rounded-full"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-medium">{post.author.name}</p>
                <p className="text-sm text-muted-foreground">{post.author.role}</p>
              </div>
            </div>
            <Button variant="outline" size="icon" className="rounded-full">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="w-full max-w-6xl mx-auto px-4 mb-16"
      >
        <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl shadow-2xl">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>

      <div className="container mx-auto max-w-3xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-xl"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </article>
  )
}
