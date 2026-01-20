import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Areas", href: "/areas" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="bg-slate-900 text-white py-1.5 px-4 text-[10px] xs:text-xs md:text-sm font-medium">
        <div className="container mx-auto flex justify-between items-center">
          <span className="truncate mr-2">Western Cape's #1 Plumbing & Renovation Experts</span>
          <a href="tel:+27824765278" className="flex items-center gap-1.5 hover:text-accent transition-colors shrink-0">
            <Phone className="h-3.5 w-3.5" />
            <span className="font-bold">082 476 5278</span>
          </a>
        </div>
      </div>
      
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg">
            <Hammer className="h-6 w-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-display font-bold text-slate-900 leading-none">RJ MASTER</span>
            <span className="text-xs font-bold text-slate-500 tracking-wider">PLUMBING & RENOVATORS</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive(item.href) ? "text-primary font-semibold" : "text-slate-600"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact">
            <Button className="bg-accent hover:bg-accent/90 text-slate-900 font-bold">
              Get Quote
            </Button>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 shadow-lg animate-in slide-in-from-top-5">
          <div className="flex flex-col p-4 space-y-4">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={`text-lg font-medium px-4 py-2 rounded-md ${
                  isActive(item.href) ? "bg-slate-50 text-primary" : "text-slate-600"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setIsOpen(false)}>
              <Button className="w-full bg-accent hover:bg-accent/90 text-slate-900 font-bold mt-2">
                Get a Free Quote
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
