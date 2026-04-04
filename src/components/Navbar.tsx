import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { ThemeButton } from "./";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = ["Home", "About", "Services", "Packages", "Contact"];

  return (
    <nav className="fixed w-full z-50 backdrop-blur bg-lightSecondary/90 dark:bg-darkPrimary/90 border-b border-black/10 dark:border-white/10">
      <div className="mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-xl font-semibold text-gray-900 dark:text-white"
          >
            Skywards
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((item) => (
              <Link
                key={item}
                to={`/${item === "Home" ? "" : item.toLowerCase()}`}
                className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
              >
                {item}
              </Link>
            ))}

            <ThemeButton />

            <Link
              to="/hire-us"
              className="ml-2 px-4 py-2 text-sm font-medium rounded-md bg-gray-900 text-white dark:bg-white dark:text-black hover:opacity-90 transition"
            >
              Hire Us
            </Link>
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeButton />

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
            >
              {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-4 mt-2 mb-4 rounded-lg bg-lightSecondary dark:bg-darkSecondary border border-black/10 dark:border-white/10 p-4 space-y-2">
          {navLinks.map((item) => (
            <Link
              key={item}
              to={`/${item === "Home" ? "" : item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-sm font-medium rounded-md text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white transition"
            >
              {item}
            </Link>
          ))}

          <Link
            to="/hire-us"
            onClick={() => setIsOpen(false)}
            className="block text-center mt-2 px-4 py-2 text-sm font-medium rounded-md bg-gray-900 text-white dark:bg-white dark:text-black"
          >
            Hire Us
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
