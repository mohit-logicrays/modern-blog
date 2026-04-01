import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-20">
      <div className="mb-16 text-center">
        <Skeleton className="h-16 w-64 mx-auto mb-6" />
        <Skeleton className="h-6 w-full max-w-2xl mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-full overflow-hidden rounded-xl border bg-card text-card-foreground shadow">
            <Skeleton className="h-48 w-full rounded-none" />
            <div className="p-6">
              <Skeleton className="h-4 w-24 mb-4" />
              <Skeleton className="h-6 w-full mb-2" />
              <Skeleton className="h-6 w-3/4 mb-4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full mt-2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
