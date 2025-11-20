import { Users, Wifi, Coffee, Briefcase, Shield, Star } from "lucide-react";

const features = [
  { icon: Users, label: "Seats up to 6 passengers" },
  { icon: Wifi, label: "Complimentary WiFi" },
  { icon: Coffee, label: "Bottled water included" },
  { icon: Briefcase, label: "Spacious luggage area" },
  { icon: Shield, label: "Fully insured vehicles" },
  { icon: Star, label: "Premium leather seats" },
];

const Fleet = () => {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-background via-luxury-deep-black to-luxury-charcoal/50 overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-luxury-chrome/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-luxury-chrome/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-chrome text-glow mb-4 sm:mb-6">
            Our Fleet
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-luxury-chrome max-w-3xl mx-auto font-light opacity-90">
            Immaculately maintained Chevrolet Suburbans for your ultimate comfort
          </p>
        </div>

        {/* Fleet Showcase */}
        <div className="max-w-6xl mx-auto">
          <div className="glass-heavy rounded-3xl sm:rounded-[2.5rem] overflow-hidden glow-soft shadow-glass-heavy">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image Side */}
              <div className="relative h-64 sm:h-80 md:h-full min-h-[400px] bg-luxury-graphite">
                <img
                  src="/assets/suv.png"
                  alt="Chevrolet Suburban luxury SUV"
                  className="w-full h-full object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-chrome mb-2">
                    Chevrolet Suburban
                  </h3>
                  <p className="text-luxury-chrome text-base sm:text-lg">
                    The epitome of luxury and space
                  </p>
                </div>
              </div>

              {/* Features Side */}
              <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-6 sm:mb-8">
                  Premium Features
                </h3>
                <div className="grid grid-cols-1 gap-5">
                  {features.map((feature, index) => (
                    <div
                      key={feature.label}
                      className="flex items-center gap-4 group animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "both" }}
                    >
                      <div className="w-12 h-12 rounded-xl bg-luxury-chrome/10 flex items-center justify-center 
                                    border border-luxury-chrome/20 group-hover:bg-luxury-chrome/20 
                                    transition-all duration-300 group-hover:scale-110">
                        <feature.icon className="w-6 h-6 text-luxury-chrome" />
                      </div>
                      <span className="text-base sm:text-lg text-foreground group-hover:text-luxury-chrome transition-colors">
                        {feature.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 sm:mt-10 pt-8 border-t border-glass-border/10">
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    All vehicles are meticulously maintained, professionally detailed, and driven by experienced, 
                    licensed chauffeurs to ensure your safety and comfort.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fleet;
