import {
  FaPaintBrush,
  FaLaptopCode,
  FaFilm,
  FaInstagram,
  FaBullhorn,
  FaChartLine,
  FaMobileAlt,
  FaGamepad,
} from "react-icons/fa";
import { motion } from "framer-motion";

const services = [
  { title: "Logo Design", icon: <FaPaintBrush className="w-8 h-8" /> },
  { title: "Websites", icon: <FaLaptopCode className="w-8 h-8" /> },
  { title: "Animations", icon: <FaFilm className="w-8 h-8" /> },
  { title: "Social Media", icon: <FaInstagram className="w-8 h-8" /> },
  { title: "Content Marketing", icon: <FaBullhorn className="w-8 h-8" /> },
  { title: "Digital Marketing", icon: <FaChartLine className="w-8 h-8" /> },
  { title: "App Development", icon: <FaMobileAlt className="w-8 h-8" /> },
  { title: "Game Development", icon: <FaGamepad className="w-8 h-8" /> },
];

const Services = () => {
  return (
    <section className="relative px-6 md:px-20 py-24 bg-darkPrimary text-white overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">Our Services</h2>
        <p className="text-gray-300 mt-2 max-w-2xl mx-auto">
          We provide a wide range of creative services to help your business
          grow and stand out in the digital world.
        </p>
      </div>

      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={i}
            className="bg-darkSecondary p-6 rounded-2xl flex flex-col items-center text-center hover:scale-105 hover:shadow-lg transition-transform duration-300"
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="text-accent mb-4">{s.icon}</div>
            <h3 className="font-semibold text-xl mb-2">{s.title}</h3>
            <p className="text-gray-400 text-sm">
              High-quality {s.title.toLowerCase()} services tailored to your
              brand's needs.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
