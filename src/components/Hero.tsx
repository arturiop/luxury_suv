import BookingWidget from "./BookingWidget";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-luxury-deep-black">
      {/* Cinematic Video Background with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover scale-105 animate-float"
            poster="/placeholder-video-poster.jpg"
            style={{ 
              filter: "brightness(0.7) contrast(1.1)",
            }}
          >
            <source src="/assets/preview.mp4" type="video/mp4" />
          </video>
        </div>
        {/* Premium gradient overlay for depth and readability */}
        <div className="absolute inset-0 gradient-overlay" />
        {/* Subtle vignette effect */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/50" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col items-center justify-center py-16 sm:py-20">
        
        {/* Hero Headline & Subheadline */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16 space-y-4 sm:space-y-6 max-w-5xl mx-auto px-4 animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-chrome text-glow leading-tight">
            Luxury SUV Rides in Los Angeles
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-luxury-chrome max-w-3xl mx-auto font-light leading-relaxed opacity-90">
            Book your private Chevrolet Suburban for airport trips, celebrations, and any occasion.
          </p>
        </div>

        {/* Elevated Booking Widget with Enhanced Glass Effect */}
        <div className="w-full max-w-6xl px-4 animate-scale-in" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
          <BookingWidget />
        </div>
      </div>

      {/* Bottom gradient fade for seamless transition */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 lg:h-40 bg-gradient-to-t from-background via-background/80 to-transparent z-[5] pointer-events-none" />
    </section>
  );
};

export default Hero;
