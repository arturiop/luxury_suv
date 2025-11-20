import { Calendar, MessageSquare, Car, Star } from "lucide-react";

const steps = [
  {
    icon: Calendar,
    number: "01",
    title: "Book Your Ride",
    description: "Fill out our simple booking form with your pickup location, destination, date, and time.",
  },
  {
    icon: MessageSquare,
    number: "02",
    title: "Get Quote & Confirm",
    description: "Receive instant pricing and confirm your reservation with our team via phone or email.",
  },
  {
    icon: Car,
    number: "03",
    title: "Professional Pickup",
    description: "Your chauffeur arrives on time in a pristine Chevrolet Suburban, ready to serve.",
  },
  {
    icon: Star,
    number: "04",
    title: "Enjoy the Ride",
    description: "Relax in luxury comfort with premium amenities while we handle the driving.",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-luxury-charcoal/50 to-background overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" className="text-luxury-chrome"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-chrome text-glow mb-4 sm:mb-6">
            How It Works
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-luxury-chrome max-w-3xl mx-auto font-light opacity-90">
            Four simple steps to premium transportation
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s`, animationFillMode: "both" }}
              >
                {/* Connecting line (hidden on mobile, shown on lg+) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-[60%] w-full h-0.5 bg-gradient-to-r from-luxury-chrome/40 to-transparent" />
                )}

                <div className="relative glass-light rounded-2xl p-6 sm:p-8 border border-glass-border/15 
                              hover:glass-heavy hover:scale-105 transition-all duration-400 group h-full">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-luxury-chrome/20 
                                flex items-center justify-center text-luxury-chrome font-bold text-lg sm:text-xl
                                border border-luxury-chrome/30 group-hover:scale-110 transition-transform">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="mb-5 sm:mb-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-luxury-chrome/20 to-luxury-chrome/5 
                                  flex items-center justify-center group-hover:scale-110 transition-transform duration-300
                                  border border-luxury-chrome/30">
                      <step.icon className="w-8 h-8 sm:w-10 sm:h-10 text-luxury-chrome" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-luxury-chrome transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
