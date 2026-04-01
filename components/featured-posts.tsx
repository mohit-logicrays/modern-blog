"use client"

import { motion } from "motion/react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const posts = [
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
]

export function FeaturedPosts() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 font-display">Featured Posts</h2>
            <p className="text-muted-foreground text-lg">Handpicked articles you shouldn&apos;t miss.</p>
          </div>
          <Link href="/blog" className="hidden md:flex items-center text-primary font-medium hover:underline underline-offset-4">
            View all posts <ArrowUpRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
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
        
        <div className="mt-10 text-center md:hidden">
          <Link href="/blog" className="inline-flex items-center text-primary font-medium hover:underline underline-offset-4">
            View all posts <ArrowUpRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
