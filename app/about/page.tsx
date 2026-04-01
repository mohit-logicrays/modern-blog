"use client"

import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 font-display">About Me</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          I&apos;m a passionate developer and designer focused on creating beautiful, functional, and accessible web experiences.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="relative aspect-square w-full max-w-md mx-auto overflow-hidden rounded-2xl shadow-2xl">
            <Image
              src="https://picsum.photos/seed/author/800/800"
              alt="Author"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold font-display">Hello, I&apos;m Jane Doe</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            With over a decade of experience in web development, I&apos;ve had the privilege of working with amazing teams to build products that millions of people use every day.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            My current focus is on React, Next.js, and creating seamless user interfaces with advanced animations and interactions. I believe that good design is invisible, but great design is felt.
          </p>

          <div className="flex gap-4 pt-4">
            <Button variant="outline" size="icon" className="rounded-full">
              <Twitter className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Github className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Linkedin className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Mail className="h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
