// import { Navigation } from "@/components";
import Hero from "@/components/Hero";
// import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
// import WhyChooseUs from "@/components/WhyChooseUs";
// import HowItWorks from "@/components/HowItWorks";
// import ServiceAreas from "@/components/ServiceAreas";
// import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import HowItWorks from "@/components/HowItWorks";
import ServiceAreas from "@/components/ServiceAreas";


const Index = () => {
  return <div className="min-h-screen">
      {/* <Navigation /> */}
      <main className="mt-16 sm:mt-0">
        <section id="about">
          <Hero />
        </section>

        <section id="Fleet">
            <Fleet />
        </section>
{/*         
        <section id="services">
            <Services />
        </section>
        
        <section id="why">
            <WhyChooseUs />
        </section> */}
        
        <section id="how">
          <HowItWorks />
        </section>
        
        <section id="service-areas">
            <ServiceAreas />
        </section>
        
        {/* <section id="testimonials">
          <Testimonials />
        </section> */}
      </main>

      <Footer />
    </div>;
};
export default Index;