import { Link } from "wouter";
import { Hammer, Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="bg-primary p-2 rounded-lg">
                <Hammer className="h-5 w-5" />
              </div>
              <span className="font-display font-bold text-lg">RJ MASTER</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Western Cape's trusted partner for premium plumbing and renovation services. Quality workmanship guaranteed.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-primary transition-colors">Emergency Plumbing</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Blocked Drains</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Leak Detection</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Bathroom Renovations</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Kitchen Renovations</Link></li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-white font-bold mb-4">Areas We Serve</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/areas" className="hover:text-primary transition-colors">Cape Town City Bowl</Link></li>
              <li><Link href="/areas" className="hover:text-primary transition-colors">Atlantic Seaboard</Link></li>
              <li><Link href="/areas" className="hover:text-primary transition-colors">Northern Suburbs</Link></li>
              <li><Link href="/areas" className="hover:text-primary transition-colors">Southern Suburbs</Link></li>
              <li><Link href="/areas" className="hover:text-primary transition-colors">West Coast</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+27123456789" className="hover:text-white">(021) 555-0123</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@rjmaster.co.za" className="hover:text-white">info@rjmaster.co.za</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Cape Town, Western Cape</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-all">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-all">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RJ Master Plumbing & Renovators. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
