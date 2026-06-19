import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="text-center space-y-8 max-w-md">
        <div className="text-9xl">🦷</div>
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-text-main tracking-tight">404 - Not Found</h1>
          <p className="text-lg text-text-muted">
            Looks like this page is missing a tooth! The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>
        <Button asChild size="lg" className="bg-primary hover:bg-primary-dark rounded-xl px-10">
          <Link href="/">Go Back Home</Link>
        </Button>
      </div>
    </main>
  )
}
