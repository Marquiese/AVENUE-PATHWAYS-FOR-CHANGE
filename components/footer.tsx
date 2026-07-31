import Link from "next/link"
import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer id="about" className="border-t border-border bg-card px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">A</span>
              </div>
              <span className="text-xl font-semibold tracking-tight text-foreground">AVENUE</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              AVENUE starts with one person who doesn&apos;t know where to turn. It ends with city hall 
              having data they can&apos;t ignore. We&apos;re building the map for change.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-foreground">Resources</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">How it works</Link></li>
              <li><Link href="#" className="hover:text-foreground">Community guidelines</Link></li>
              <li><Link href="#" className="hover:text-foreground">Privacy policy</Link></li>
              <li><Link href="#" className="hover:text-foreground">For organizations</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground">Connect</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">About us</Link></li>
              <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
              <li><Link href="#" className="hover:text-foreground">Partner with us</Link></li>
              <li><Link href="#" className="hover:text-foreground">Volunteer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p className="flex items-center gap-1">
            Built with <Heart className="h-4 w-4 text-destructive" /> for communities everywhere
          </p>
          <p>&copy; {new Date().getFullYear()} AVENUE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
