import { Hero } from "@/components/hero"
import { FeaturedPosts } from "@/components/featured-posts"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <FeaturedPosts />
    </div>
  )
}
