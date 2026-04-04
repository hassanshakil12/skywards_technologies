import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaProjectDiagram, FaPalette, FaLaptopCode } from "react-icons/fa";

const statsData = [
  {
    label: "Projects",
    icon: <FaProjectDiagram className="w-10 h-10" />,
    target: 545,
  },
  { label: "Designs", icon: <FaPalette className="w-10 h-10" />, target: 272 },
  {
    label: "Websites",
    icon: <FaLaptopCode className="w-10 h-10" />,
    target: 545,
  },
];

const Stats = () => {
  const [counts, setCounts] = useState(statsData.map(() => 0));

  useEffect(() => {
    const intervals = statsData.map((stat, idx) => {
      let current = 0;
      return setInterval(() => {
        current += Math.ceil(stat.target / 100);
        if (current >= stat.target) {
          current = stat.target;
          clearInterval(intervals[idx]);
        }
        setCounts((prev) => {
          const updated = [...prev];
          updated[idx] = current;
          return updated;
        });
      }, 25);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <section className="py-24 bg-darkPrimary text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          Always Looking For New Challenges
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              className="bg-darkSecondary rounded-2xl p-10 flex flex-col items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <div className="text-accent mb-4">{stat.icon}</div>
              <motion.p className="text-4xl md:text-5xl font-bold text-white mb-2">
                {counts[idx]}+
              </motion.p>
              <p className="text-gray-400 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Optional Background Grid for style */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
    </section>
  );
};

export default Stats;
