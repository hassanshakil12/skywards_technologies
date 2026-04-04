import type { ReactNode } from "react";
import CTAButton from "./CTAButton";

interface PackageCardProps {
  title: string;
  price: string;
  icon?: ReactNode;
  features?: string[];
  ctaText?: string;
  ctaLink?: string;
}

const PackageCard = ({
  title,
  price,
  icon,
  features = [],
  ctaText = "Get Started",
  ctaLink = "/hire-us",
}: PackageCardProps) => {
  return (
    <div className="bg-darkSecondary rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300">
      <div className="text-accent text-5xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-3xl font-extrabold text-blue-500 mb-4">{price}</p>

      <ul className="text-gray-300 mb-6 space-y-2">
        {features.map((f, idx) => (
          <li key={idx}>• {f}</li>
        ))}
      </ul>

      <CTAButton to={ctaLink}>{ctaText}</CTAButton>
    </div>
  );
};

export default PackageCard;
