import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-white border-t border-primary/10 py-12 mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-serif text-2xl font-semibold text-primary tracking-tight">
              Konfide
            </span>
            <p className="text-sm text-muted-foreground">
              India's fastest path to feeling better.
            </p>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-6">
            <Link href="/about" className="text-sm text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/privacy" className="text-sm text-foreground hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-foreground hover:text-primary transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="text-sm text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>
        </div>
        
        <div className="mt-8 pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Konfide. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with care in Bangalore 🌿
          </p>
        </div>
      </div>
    </footer>
  );
}
