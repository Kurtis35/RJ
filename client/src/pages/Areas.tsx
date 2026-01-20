import { MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";

export default function Areas() {
  const regions = [
    {
      name: "City Bowl",
      areas: ["Cape Town CBD", "Gardens", "Vredehoek", "Oranjezicht", "Tamboerskloof", "Green Point"]
    },
    {
      name: "Atlantic Seaboard",
      areas: ["Sea Point", "Camps Bay", "Clifton", "Bantry Bay", "Fresnaye", "Hout Bay"]
    },
    {
      name: "Southern Suburbs",
      areas: ["Claremont", "Newlands", "Rondebosch", "Wynberg", "Constantia", "Tokai"]
    },
    {
      name: "Northern Suburbs",
      areas: ["Bellville", "Durbanville", "Plattekloof", "Edgemead", "Century City", "Goodwood"]
    },
    {
      name: "West Coast",
      areas: ["Table View", "Bloubergstrand", "Parklands", "Sunningdale", "Melkbosstrand"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SEO 
        title="Service Areas - Western Cape" 
        description="We serve the greater Western Cape area including Cape Town City Bowl, Atlantic Seaboard, Southern Suburbs, Northern Suburbs, and West Coast."
      />
      <Header />
      
      <main className="flex-grow">
        <section className="bg-slate-50 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900">Areas We Serve</h1>
              <p className="text-xl text-slate-600">
                RJ Master Plumbing & Renovators proudly serves homeowners and businesses across the Western Cape.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regions.map((region) => (
                <Card key={region.name} className="border-t-4 border-t-primary shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-blue-50 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900">{region.name}</h2>
                    </div>
                    <ul className="grid grid-cols-1 gap-3">
                      {region.areas.map((area) => (
                        <li key={area} className="flex items-center text-slate-600 border-b border-slate-50 pb-2 last:border-0 last:pb-0 hover:text-primary transition-colors cursor-default">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent mr-3"></span>
                          {area}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Unsplash map concept image */}
            <div className="mt-20 rounded-3xl overflow-hidden shadow-2xl relative h-[400px]">
              <div className="absolute inset-0 bg-slate-900/40 z-10 flex items-center justify-center">
                <div className="text-center text-white p-6 backdrop-blur-sm bg-black/20 rounded-xl">
                  <h3 className="text-3xl font-bold mb-2">Don't see your area?</h3>
                  <p className="text-lg opacity-90">Contact us, we often travel for larger projects.</p>
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
                alt="Map of Cape Town" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
