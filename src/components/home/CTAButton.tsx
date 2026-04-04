import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type CTAButtonProps = {
  to?: string;
  children: ReactNode;
};

const CTAButton = ({ to = "/", children }: CTAButtonProps) => {
  return (
    <Link
      to={to}
      className="inline-block mt-6 px-6 py-3 text-sm font-medium rounded-md bg-gray-900 text-white dark:bg-white dark:text-black hover:opacity-90 transition"
    >
      {children}
    </Link>
  );
};

export default CTAButton;
