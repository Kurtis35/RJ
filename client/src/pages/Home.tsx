import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Phone, ShieldCheck, Clock, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { ReviewCard } from "@/components/ReviewCard";
import { useReviews } from "@/hooks/use-reviews";

export default function Home() {
  const { reviews } = useReviews();
  const featuredReviews = reviews.slice(0, 3);

  const services = [
    { title: "Emergency Plumbing", icon: Clock, desc: "24/7 Rapid response for burst pipes, leaks, and urgent repairs." },
    { title: "Blocked Drains", icon: Wrench, desc: "Specialized equipment to clear stubborn blockages quickly." },
    { title: "Renovations", icon: HammerIcon, desc: "Turnkey bathroom and kitchen renovations with premium finishes." },
  ];

  const features = [
    "Licensed & Insured Experts",
    "6-Month Workmanship Guarantee",
    "Transparent Upfront Pricing",
    "No Call-Out Fee if Quote Accepted"
  ];

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "PlumbingService",
    "name": "RJ Master Plumbing & Renovators",
    "image": "https://images.unsplash.com/photo-1581094794329-cd1096d7a43f",
    "telephone": "+27215550123",
    "url": "https://rjmaster.co.za",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Cape Town",
      "addressRegion": "Western Cape",
      "addressCountry": "ZA"
    },
    "priceRange": "$$"
  };

  return (
    <div className="min-h-screen flex flex-col font-body">
      <SEO 
        title="Best Plumbers & Renovators in Western Cape" 
        description="RJ Master Plumbing: #1 trusted emergency plumbers and renovation experts in Cape Town. 24/7 service, blocked drains, leak detection, and luxury bathroom renovations."
        schema={localBusinessSchema}
      />
      <Header />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative h-[600px] flex items-center overflow-hidden">
          {/* Unsplash image: Professional plumber working in modern bathroom */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop")' }}
          >
            <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
          </div>

          <div className="container mx-auto px-4 z-10 relative text-white">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-1 mb-6 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-sm font-medium text-primary-foreground">Available 24/7 for Emergencies</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6 text-white drop-shadow-md">
                #1 Trusted Plumbing & Renovation Experts in the Western Cape
              </h1>
              <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl leading-relaxed">
                From emergency repairs to full luxury renovations — quality workmanship, fast response times, and honest pricing you can rely on.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-slate-900 font-bold text-lg px-8 h-14 w-full sm:w-auto">
                    Get a Free Quote
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold text-lg px-8 h-14 w-full sm:w-auto">
                    View Services
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* TRUST SIGNALS */}
        <section className="bg-white py-12 border-b border-slate-100">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {features.map((feature, i) => (
                <div key={i} className="flex flex-col items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center text-primary">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <span className="font-semibold text-slate-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES HIGHLIGHT */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Expert Services You Can Trust</h2>
              <p className="text-slate-600">
                We combine traditional craftsmanship with modern technology to deliver superior results for your home or business.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-14 w-14 bg-blue-50 rounded-xl flex items-center justify-center text-primary mb-6">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  <Link href="/services" className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all group">
                    Learn More <ArrowRight className="h-4 w-4 ml-1 group-hover:ml-0" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS PREVIEW */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Client Testimonials</h2>
                <p className="text-slate-600">See what our satisfied customers in the Western Cape have to say.</p>
              </div>
              <Link href="/reviews">
                <Button variant="outline" className="hidden md:flex">View All Reviews</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
            
            <div className="mt-8 text-center md:hidden">
              <Link href="/reviews">
                <Button variant="outline">View All Reviews</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10"></div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Need a Plumber Now?</h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Don't let a small leak become a big problem. Contact us today for fast, reliable service.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-slate-900 font-bold text-lg px-10 h-14">
                  Request Service
                </Button>
              </Link>
              <a href="tel:+27824765278">
                <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800 hover:text-white font-semibold text-lg px-10 h-14 gap-2">
                  <Phone className="h-5 w-5" /> Call 082 476 5278
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function HammerIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9" />
      <path d="m18 15 4-4" />
      <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a3 3 0 0 1 2.12.88C18.32 13.9 19.32 14.9 22 18l-1.5 2-1-1" />
    </svg>
  );
}
