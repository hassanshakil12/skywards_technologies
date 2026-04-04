import { Link } from "react-router-dom";
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-black/10 dark:border-white/10 bg-lightSecondary dark:bg-darkPrimary text-gray-600 dark:text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Skywards
          </h2>
          <p className="text-sm leading-relaxed">
            Skywards Technologies is a design company focused on building modern
            digital experiences including websites, branding, and applications.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {["Home", "About", "Services", "Packages", "Contact"].map(
              (item) => (
                <li key={item}>
                  <Link
                    to={`/${item === "Home" ? "" : item.toLowerCase()}`}
                    className="hover:text-gray-900 dark:hover:text-white transition"
                  >
                    {item}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            Services
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Logo Design & Branding</li>
            <li>Website Development</li>
            <li>Social Media Design</li>
            <li>Animations</li>
            <li>App Development</li>
            <li>Game Development</li>
            <li>Digital Marketing</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            Contact
          </h3>

          <div className="space-y-2 text-sm">
            <p>USA</p>
            <p>+1 (555) 123-4567</p>
            <p>info@skywards.com</p>
          </div>

          {/* Socials */}
          <div className="flex space-x-4 mt-4">
            <a
              href="#"
              className="hover:text-gray-900 dark:hover:text-white transition"
            >
              <FiFacebook size={18} />
            </a>
            <a
              href="#"
              className="hover:text-gray-900 dark:hover:text-white transition"
            >
              <FiTwitter size={18} />
            </a>
            <a
              href="#"
              className="hover:text-gray-900 dark:hover:text-white transition"
            >
              <FiInstagram size={18} />
            </a>
            <a
              href="#"
              className="hover:text-gray-900 dark:hover:text-white transition"
            >
              <FiLinkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-black/10 dark:border-white/10 text-center text-xs py-4 text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Skywards Technologies. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
