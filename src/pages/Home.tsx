import AboutUs from "../components/home/AboutUs";
import HeroSlider from "../components/home/HeroSlider";
import Services from "../components/home/Services";
import Stats from "../components/home/Stats";
import Packages from "../components/home/Packages";
import ComboOffer from "../components/home/ComboOffer";
import HireUs from "../components/home/HireUs";
import Testimonials from "../components/home/Testimonials";

export default function Home() {
  return (
    <div className="bg-gray-950 text-white">
      {/* Hero Slider */}
      <HeroSlider />

      {/* About */}
      <AboutUs />

      {/* Services */}
      <Services />

      {/* Stats */}
      <Stats />

      {/* Packages */}
      <Packages />

      {/* Combo */}
      <ComboOffer />

      {/* Hire Virtually */}
      <HireUs />

      {/* Testimonials */}
      <Testimonials />
    </div>
  );
}
