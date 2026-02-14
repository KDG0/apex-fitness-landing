import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import Stats from "./components/Stats";
import Pricing from "./components/Pricing";
import Trainers from "./components/Trainers";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0c0c0c]">
      <Navbar />
      <Hero />
      <Programs />
      <Stats />
      <Pricing />
      <Trainers />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
