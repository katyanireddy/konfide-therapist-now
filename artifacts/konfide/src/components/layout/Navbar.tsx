import { Link } from "wouter";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-primary/10 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-3xl font-semibold text-primary tracking-tight">
            Konfide
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#how-it-works" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            How it works
          </Link>
          <Link href="/find-therapist" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Find a Therapist
          </Link>
          <Link href="/pricing" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Pricing
          </Link>
          <Link href="/for-corporates" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            For Corporates
          </Link>
          <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            About
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="border border-primary/20 rounded-full hover:bg-primary/5 hover:text-primary">
            Log in
          </Button>
          <Button className="rounded-full bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/20">
            Book a session
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-primary/10 p-4 flex flex-col gap-4 shadow-lg">
          <Link href="/#how-it-works" className="text-base font-medium py-2 text-foreground" onClick={() => setMobileMenuOpen(false)}>How it works</Link>
          <Link href="/find-therapist" className="text-base font-medium py-2 text-foreground" onClick={() => setMobileMenuOpen(false)}>Find a Therapist</Link>
          <Link href="/pricing" className="text-base font-medium py-2 text-foreground" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
          <Link href="/for-corporates" className="text-base font-medium py-2 text-foreground" onClick={() => setMobileMenuOpen(false)}>For Corporates</Link>
          <Link href="/about" className="text-base font-medium py-2 text-foreground" onClick={() => setMobileMenuOpen(false)}>About</Link>
          <div className="flex flex-col gap-3 pt-2">
            <Button variant="outline" className="w-full rounded-full border-primary/20">Log in</Button>
            <Button className="w-full rounded-full bg-primary text-white">Book a session</Button>
          </div>
        </div>
      )}
    </header>
  );
}
