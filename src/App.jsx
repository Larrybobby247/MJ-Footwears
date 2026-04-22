import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="antialiased">
      <Navbar />
      <Hero />
      <Products />
      <WhyUs />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
