import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TestimonialCard from "./TestimonialCard";

const testimonials = [
  {
    quote:
      "Skywards delivered an outstanding website with a beautiful design and flawless functionality.",
    name: "John Doe",
    role: "CEO",
    company: "TechCorp",
    avatar: "/images/avatar1.jpg",
  },
  {
    quote:
      "Amazing creativity and dedication! Our branding has never looked better.",
    name: "Jane Smith",
    role: "Marketing Manager",
    company: "CreativeWorks",
    avatar: "/images/avatar2.jpg",
  },
  {
    quote:
      "Their digital marketing strategy helped us grow our online presence exponentially.",
    name: "Michael Lee",
    role: "Founder",
    company: "StartupHub",
    avatar: "/images/avatar3.jpg",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="px-8 py-24 bg-darkPrimary text-white text-center relative overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Testimonials</h2>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <TestimonialCard {...testimonials[index]} />
        </motion.div>
      </AnimatePresence>

      {/* Optional navigation buttons */}
      <div className="absolute top-1/2 left-0 right-0 flex justify-between px-8 -translate-y-1/2">
        <button
          onClick={() =>
            setIndex(
              (prev) => (prev - 1 + testimonials.length) % testimonials.length,
            )
          }
          className="bg-darkSecondary p-3 rounded-full hover:bg-blue-600 transition"
        >
          &#10094;
        </button>
        <button
          onClick={() => setIndex((prev) => (prev + 1) % testimonials.length)}
          className="bg-darkSecondary p-3 rounded-full hover:bg-blue-600 transition"
        >
          &#10095;
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
