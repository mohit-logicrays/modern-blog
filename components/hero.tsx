"use client"

import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { BlurFade } from "@/components/magicui/blur-fade"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="container mx-auto max-w-6xl px-4 relative z-10">
        <div className="max-w-3xl">
          <BlurFade delay={0.1} inView>
            <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium mb-6 bg-background/50 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              Welcome to ModernBlog
            </div>
          </BlurFade>
          
          <BlurFade delay={0.2} inView>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 font-display leading-[1.1]">
              Writing that <span className="text-muted-foreground italic">inspires</span> and
              <br className="hidden md:block" /> ideas that <span className="text-primary">matter.</span>
            </h1>
          </BlurFade>
          
          <BlurFade delay={0.3} inView>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Explore a curated collection of thoughts, tutorials, and stories on design, technology, and the future of the web.
            </p>
          </BlurFade>
          
          <BlurFade delay={0.4} inView>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full h-12 px-8 text-base">
                <Link href="/blog">
                  Read the Blog <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full h-12 px-8 text-base">
                <Link href="/about">About the Author</Link>
              </Button>
            </div>
          </BlurFade>
        </div>
      </div>
      
      {/* Background decorative elements */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-secondary/50 rounded-full blur-3xl -z-10 pointer-events-none" />
    </section>
  )
}
