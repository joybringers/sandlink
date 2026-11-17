import Link from "next/link";
import { Home, ArrowLeft, Search } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4">

      <div className="w-full max-w-sm text-center">

        <div className="flex justify-center mb-8">
          <Logo variant="mark" size="lg" />
        </div>

        {/* Large 404 */}
        <div className="mb-6">
          <p className="text-8xl font-black text-ink leading-none tracking-tight">404</p>
          <div className="w-16 h-1 bg-sand rounded-full mx-auto mt-4" />
        </div>

        <h1 className="text-2xl font-bold text-ink mb-3">Page not found</h1>
        <p className="text-base text-ink-500 leading-relaxed mb-8">
          The page you are looking for does not exist or may have been moved.
        </p>

        <div className="space-y-3">
          <Link href="/" className="btn-primary w-full">
            <Home size={18} />
            Go to home
          </Link>
          <Link href="/order" className="btn-secondary w-full">
            <Search size={18} />
            Find sand
          </Link>
          <Link href="javascript:history.back()" className="btn-ghost w-full">
            <ArrowLeft size={18} />
            Go back
          </Link>
        </div>

        <p className="mt-10 text-sm text-ink-400">
          Need help? <Link href="/help" className="text-river font-semibold hover:underline">Contact us</Link>
        </p>

      </div>

    </div>
  );
}
