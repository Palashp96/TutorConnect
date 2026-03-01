import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "../assets/logo.png";

const navLinks = [
  { label: "Find Tutors", href: "/find-tutor" },
  { label: "Explore", href: "/explore" },
  { label: "Career", href: "/career" },
  { label: "Store", href: "/store" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string) => location.pathname === href;

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="section-container">
        <nav className="flex items-center justify-between h-25">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="TutorConnect Logo"
              className="h-20 w-auto object-contain transition-transform group-hover:scale-105"
            />

            <span className="font-display text-2xl font-bold leading-none">
              <span className="text-gradient-primary">Tutor</span>
              <span className="text-foreground">Connect</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(link.href)
                  ? "bg-secondary text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/find-tutor">
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <Search className="w-4 h-4 mr-1.5" />
                Search
              </Button>
            </Link>
            <Link to="/auth?mode=login">
              <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-secondary">
                Log In
              </Button>
            </Link>
            <Link to="/auth?mode=register">
              <Button size="sm" className="bg-hero-gradient text-white border-0 shadow-md hover:shadow-lg hover:opacity-90 transition-all">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden pb-4 pt-2 border-t border-border animate-fade-in-up">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive(link.href)
                    ? "bg-secondary text-primary font-semibold"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-3 px-1">
                <Link to="/auth?mode=login" onClick={() => setOpen(false)}>
                  <Button variant="outline" className="w-full border-primary text-primary">Log In</Button>
                </Link>
                <Link to="/auth?mode=register" onClick={() => setOpen(false)}>
                  <Button className="w-full bg-hero-gradient text-white border-0">Get Started Free</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
