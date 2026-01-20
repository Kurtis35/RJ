import { motion } from "framer-motion";
import { Wrench, Droplets, Bath, Flame, Waves, Construction, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";

export default function Services() {
  const servicesList = [
    {
      id: "emergency",
      title: "Emergency Plumbing",
      icon: Flame,
      desc: "24/7 Rapid response for burst pipes, geyser failures, and overflowing drains. We arrive fully stocked to fix the problem on the first visit.",
      img: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?q=80&w=2000&auto=format&fit=crop"
    },
    {
      id: "drains",
      title: "Blocked Drains",
      icon: Waves,
      desc: "Advanced hydro-jetting and camera inspection technology to clear stubborn blockages and identify root causes without unnecessary digging.",
      img: "https://images.unsplash.com/photo-1621905476059-5f8126e84d16?q=80&w=2000&auto=format&fit=crop"
    },
    {
      id: "leak-detection",
      title: "Leak Detection",
      icon: Droplets,
      desc: "Non-invasive acoustic and thermal imaging leak detection. We pinpoint hidden leaks behind walls and under floors to minimize damage.",
      img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=2000&auto=format&fit=crop"
    },
    {
      id: "bathroom",
      title: "Bathroom Renovations",
      icon: Bath,
      desc: "Complete luxury bathroom transformations. From design to installation, including tiling, waterproofing, and fixture fitting.",
      img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=2000&auto=format&fit=crop"
    },
    {
      id: "kitchen",
      title: "Kitchen Renovations",
      icon: Construction,
      desc: "Modern kitchen plumbing solutions, sink installations, gas hob connections, and full-scale remodeling services.",
      img: "https://images.unsplash.com/photo-1556911220-e6db7e1209b6?q=80&w=2000&auto=format&fit=crop"
    },
    {
      id: "maintenance",
      title: "General Maintenance",
      icon: Wrench,
      desc: "Routine maintenance for taps, toilets, valves, and pressure control systems to prevent costly emergencies.",
      img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=2000&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SEO 
        title="Plumbing & Renovation Services" 
        description="Comprehensive plumbing services: Emergency repairs, blocked drains, leak detection, and full bathroom/kitchen renovations in Western Cape."
      />
      <Header />
      
      <main className="flex-grow">
        {/* Header */}
        <section className="bg-slate-900 py-20 text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Our Services</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Professional solutions for every plumbing need, delivered with precision and care.
            </p>
          </div>
        </section>

        {/* Services List */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="grid gap-16">
              {servicesList.map((service, idx) => (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`flex flex-col md:flex-row gap-8 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="flex-1 w-full">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video group">
                      <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
                      <img 
                        src={service.img} 
                        alt={service.title} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-6">
                    <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center text-primary">
                      <service.icon className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900">{service.title}</h2>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      {service.desc}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {["Professional Assessment", "Quality Parts Guaranteed", "Experienced Technicians"].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-700 font-medium">
                          <div className="h-2 w-2 bg-accent rounded-full"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact">
                      <Button className="bg-slate-900 hover:bg-primary text-white font-semibold px-8">
                        Book Service <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary text-white text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-6">Not sure what's wrong?</h2>
            <p className="text-xl mb-8 opacity-90">Let our experts diagnose the issue. We offer comprehensive leak detection and assessments.</p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-bold border-none">
                Contact Us for Advice
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
