import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-luxury-deep-black border-t border-glass-border/10">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          
          {/* Company Info */}
          <div className="space-y-5">
            <h3 className="text-2xl sm:text-3xl font-bold text-chrome">
              LA Luxury Rides
            </h3>
            <p className="text-base text-muted-foreground leading-relaxed">
              Premium Chevrolet Suburban transportation services across Los Angeles County. 
              Your comfort and satisfaction are our top priorities.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-lg glass-light border border-glass-border/15 flex items-center justify-center
                         hover:glass-heavy hover:scale-110 transition-all duration-300 group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-luxury-chrome group-hover:text-foreground transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg glass-light border border-glass-border/15 flex items-center justify-center
                         hover:glass-heavy hover:scale-110 transition-all duration-300 group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-luxury-chrome group-hover:text-foreground transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg glass-light border border-glass-border/15 flex items-center justify-center
                         hover:glass-heavy hover:scale-110 transition-all duration-300 group"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-luxury-chrome group-hover:text-foreground transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h4 className="text-lg sm:text-xl font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Services", "Fleet", "About Us", "Contact", "Book Now"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-base text-muted-foreground hover:text-luxury-chrome transition-colors duration-300 inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-5">
            <h4 className="text-lg sm:text-xl font-semibold text-foreground">Our Services</h4>
            <ul className="space-y-3">
              {[
                "Airport Transfers",
                "Corporate Events",
                "Special Occasions",
                "Hourly Service",
                "Wedding Transportation",
                "Group Transportation",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="text-base text-muted-foreground hover:text-luxury-chrome transition-colors duration-300 inline-block"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-5">
            <h4 className="text-lg sm:text-xl font-semibold text-foreground">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-luxury-chrome flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+13105551234" className="text-base text-muted-foreground hover:text-luxury-chrome transition-colors">
                    (310) 555-1234
                  </a>
                  <p className="text-sm text-muted-foreground/70">24/7 Availability</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-luxury-chrome flex-shrink-0 mt-0.5" />
                <a href="mailto:info@laluxuryrides.com" className="text-base text-muted-foreground hover:text-luxury-chrome transition-colors">
                  info@laluxuryrides.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-luxury-chrome flex-shrink-0 mt-0.5" />
                <span className="text-base text-muted-foreground">
                  Los Angeles, CA 90001
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-luxury-chrome flex-shrink-0 mt-0.5" />
                <span className="text-base text-muted-foreground">
                  Available 24/7
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-glass-border/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} LA Luxury Rides. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-luxury-chrome transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-luxury-chrome transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
