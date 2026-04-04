import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CTAButton from "./CTAButton";
import ParticlesBackground from "./ParticlesBackground";

const slides = [
  {
    title: "Build Modern Digital Products",
    desc: "We design and develop high-quality websites and applications.",
    image: "img/slide1.jpg",
    cta: { text: "Get Started", link: "/hire-us" },
  },
  {
    title: "Creative Design & Branding",
    desc: "We craft strong brand identities that stand out.",
    image: "img/slide2.jpg",
    cta: { text: "View Services", link: "/services" },
  },
  {
    title: "Grow Your Business Online",
    desc: "Marketing strategies that deliver real results.",
    image: "img/slide3.jpg",
    cta: { text: "Contact Us", link: "/contact" },
  },
];

const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1 }}
        >
          {/* Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[index].image})` }}
          />

          {/* Deep Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/90" />

          {/* Accent Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(99,102,241,0.25),transparent_60%)]" />

          {/* Grid */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Particles Layer */}
      <ParticlesBackground />

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index + "-content"}
          className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white max-w-3xl leading-tight">
            {slides[index].title}
          </h1>

          <p className="mt-4 text-gray-300 max-w-xl">{slides[index].desc}</p>

          <CTAButton to={slides[index].cta.link}>
            {slides[index].cta.text}
          </CTAButton>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default HeroSlider;
