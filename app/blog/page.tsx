"use client"

import { motion } from "motion/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"

const allPosts = [
  {
    id: "1",
    title: "The Future of Web Development with Next.js",
    description: "Explore the latest features in Next.js 15 and how they are changing the way we build web applications.",
    date: "April 1, 2026",
    category: "Technology",
    image: "https://picsum.photos/seed/tech1/800/600",
    slug: "future-of-web-dev",
  },
  {
    id: "2",
    title: "Mastering Framer Motion for React",
    description: "A comprehensive guide to creating smooth, performant animations in your React applications.",
    date: "March 28, 2026",
    category: "Design",
    image: "https://picsum.photos/seed/design1/800/600",
    slug: "mastering-framer-motion",
  },
  {
    id: "3",
    title: "Building Accessible UI Components",
    description: "Why accessibility matters and how to build components that everyone can use.",
    date: "March 20, 2026",
    category: "Development",
    image: "https://picsum.photos/seed/code1/800/600",
    slug: "accessible-ui-components",
  },
  {
    id: "4",
    title: "Typography in Modern Web Design",
    description: "How to choose and pair fonts effectively to create beautiful and readable interfaces.",
    date: "March 15, 2026",
    category: "Design",
    image: "https://picsum.photos/seed/type1/800/600",
    slug: "typography-modern-web",
  },
  {
    id: "5",
    title: "The Rise of AI in Software Engineering",
    description: "How artificial intelligence is transforming the daily workflow of developers.",
    date: "March 10, 2026",
    category: "Technology",
    image: "https://picsum.photos/seed/ai1/800/600",
    slug: "rise-of-ai-engineering",
  },
  {
    id: "6",
    title: "Understanding Server Components",
    description: "A deep dive into React Server Components and when to use them versus Client Components.",
    date: "March 5, 2026",
    category: "Development",
    image: "https://picsum.photos/seed/server1/800/600",
    slug: "understanding-server-components",
  },
]

export default function BlogPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 font-display">Our Blog</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Thoughts, tutorials, and insights on web development, design, and technology.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {allPosts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={`/blog/${post.slug}`} className="group block h-full">
              <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-transparent hover:border-border bg-background/50 backdrop-blur-sm">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-md hover:bg-background/90">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground font-mono">{post.date}</span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-3 text-base">
                    {post.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
