import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="font-bold text-xl">
                CLAT<span className="text-primary">Prep</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted platform for CLAT exam preparation with AI-powered tools and comprehensive practice.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/practice" className="text-muted-foreground hover:text-primary transition">
                  Practice Questions
                </Link>
              </li>
              <li>
                <Link href="/daily-target" className="text-muted-foreground hover:text-primary transition">
                  Daily Target
                </Link>
              </li>
              <li>
                <Link href="/real-test" className="text-muted-foreground hover:text-primary transition">
                  Mock Tests
                </Link>
              </li>
              <li>
                <Link href="/progress" className="text-muted-foreground hover:text-primary transition">
                  Progress
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://www.youtube.com/@iquantaCAT" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition"
                >
                  iQuanta YouTube
                </a>
              </li>
              <li>
                <Link href="/ai-assistant" className="text-muted-foreground hover:text-primary transition">
                  AI Assistant
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary transition">
                  Study Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-primary transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2025 CLATPrep. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
