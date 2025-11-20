import { MapPin, CheckCircle2 } from "lucide-react";

const areas = [
  "Los Angeles International Airport (LAX)",
  "Downtown Los Angeles",
  "Hollywood & West Hollywood",
  "Beverly Hills & Century City",
  "Santa Monica & Venice Beach",
  "Pasadena & San Gabriel Valley",
  "Long Beach & South Bay",
  "San Fernando Valley",
  "Orange County (Additional Fee)",
  "Malibu & Pacific Palisades",
];

const ServiceAreas = () => {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-luxury-black overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-luxury-deep-black via-luxury-charcoal/30 to-luxury-deep-black" />
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            
            {/* Content Side */}
            <div className="animate-fade-in-up">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <MapPin className="w-8 h-8 sm:w-10 sm:h-10 text-luxury-chrome" />
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-chrome text-glow">
                  Service Areas
                </h2>
              </div>
              
              <p className="text-lg sm:text-xl text-luxury-chrome mb-8 sm:mb-10 font-light opacity-90 leading-relaxed">
                We proudly serve all of Los Angeles County and surrounding areas with premium luxury transportation.
              </p>

              {/* Areas List */}
              <div className="grid sm:grid-cols-2 gap-4">
                {areas.map((area, index) => (
                  <div
                    key={area}
                    className="flex items-start gap-3 animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.05}s`, animationFillMode: "both" }}
                  >
                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-luxury-chrome flex-shrink-0 mt-0.5" />
                    <span className="text-base sm:text-lg text-foreground">
                      {area}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 sm:mt-10 p-6 sm:p-8 glass-light rounded-2xl border border-glass-border/15">
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Not listed?</strong> We also service surrounding counties and 
                  can arrange custom routes anywhere in Southern California. Contact us for a personalized quote.
                </p>
              </div>
            </div>

            {/* Map Side (Placeholder) */}
            <div className="animate-scale-in" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
              <div className="glass-heavy rounded-3xl overflow-hidden border border-glass-border/20 glow-soft shadow-glass-heavy aspect-square lg:aspect-auto lg:h-[600px]">
                <div className="relative w-full h-full bg-luxury-graphite flex items-center justify-center">
                  {/* Placeholder for map */}
                  <div className="absolute inset-0 bg-gradient-to-br from-luxury-chrome/10 via-transparent to-luxury-chrome/10" />
                  <img
                    src="/placeholder.svg"
                    alt="Los Angeles County service map"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <MapPin className="w-16 h-16 sm:w-20 sm:h-20 text-luxury-chrome mx-auto mb-4 animate-float" />
                      <p className="text-xl sm:text-2xl font-bold text-chrome">
                        Serving Greater Los Angeles
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
