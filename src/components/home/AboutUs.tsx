import CTAButton from "./CTAButton";
import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <section className="relative px-6 md:px-20 py-24 bg-darkPrimary text-center overflow-hidden">
      {/* Optional subtle background gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-darkPrimary via-darkSecondary to-darkPrimary/90 -z-10" />

      <motion.div
        className="relative max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
          About Us
        </h2>
        <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
          Skywards Technologies is an award-winning digital marketing agency
          specializing in website development, creative design, animated videos,
          logo branding, and brochure design. We craft digital experiences that
          help brands stand out.
        </p>

        <CTAButton to="/about">Explore More</CTAButton>
      </motion.div>
    </section>
  );
};

export default AboutUs;
