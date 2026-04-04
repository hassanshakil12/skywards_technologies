import PackageCard from "./PackageCard";
import { FaStar, FaLaptop, FaPalette } from "react-icons/fa";

const Packages = () => {
  const packages = [
    {
      title: "Logo Basic",
      price: "$59",
      icon: <FaPalette />,
      features: ["3 Logo Concepts", "1 Revision", "AI Assistance"],
    },
    {
      title: "Website Basic",
      price: "$549",
      icon: <FaLaptop />,
      features: ["5 Pages Website", "Responsive Design", "SEO Optimized"],
    },
    {
      title: "Social Media",
      price: "$799",
      icon: <FaStar />,
      features: ["10 Social Media Posts", "Animations", "Brand Style Guide"],
    },
  ];

  return (
    <section className="px-8 py-24 bg-darkPrimary text-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Packages
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {packages.map((pkg, idx) => (
          <PackageCard
            key={idx}
            title={pkg.title}
            price={pkg.price}
            icon={pkg.icon}
            features={pkg.features}
          />
        ))}
      </div>
    </section>
  );
};

export default Packages;
