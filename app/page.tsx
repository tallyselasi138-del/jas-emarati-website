import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import FeaturedProducts from "../components/Featuredproducts";
import Brands from "../components/Brands";
import WhyChooseUs from "../components/WhyChooseUs";
import ContactCTA from "../components/ContactCTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <About />

      <Services />

      <FeaturedProducts />

      <Brands />

      <WhyChooseUs />
      
      <ContactCTA />

      <Footer />
    </>
  );
}