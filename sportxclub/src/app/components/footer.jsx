import { motion } from "motion/react";
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import { ScrollSection } from "./scroll-section";
import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-12 md:pt-16 pb-6 md:pb-8 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#39ff14] opacity-5 blur-[150px]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Brand */}
          <div>
            <div className="text-2xl md:text-3xl font-semibold mb-3 md:mb-4 inline-block" style={{ fontFamily: "'Baloo 2', cursive" }}>
              <span className="text-white">Sport</span>
              <span className="text-[#39ff14] relative inline-block mx-1">
                <span className="relative z-10">X</span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="block w-[3px] h-[140%] bg-[#8bc34a] rotate-[25deg]"></span>
                </span>
              </span>
              <span className="text-white">Club</span>
            </div>
            <p className="text-white/50 mb-4 md:mb-6 font-light leading-relaxed text-xs md:text-sm">
              Your ultimate destination for booking premium sports venues across the city.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/sportxclubs?igsh=b2VtM3UwbWd6bXdh" },
                { Icon: Twitter, href: "#" },
                { Icon: Linkedin, href: "https://www.linkedin.com/company/sportxclubs/" },
                { Icon: Facebook, href: "#" }
              ].map(({ Icon, href }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 md:w-9 md:h-9 bg-white/5 border border-white/10 rounded-md flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <Icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-white/70" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-medium mb-4 md:mb-6 text-sm md:text-base">Quick Links</h3>
            <ul className="space-y-2 md:space-y-3">
              {[
                { name: "About Us", path: "/about" },
                { name: "Venues", path: "/venues" },
                { name: "Tournaments", path: "/tournaments" },
                { name: "Contact", path: "/contact" },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-white/50 hover:text-white transition-colors text-xs md:text-sm font-light inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sports */}
          <div>
            <h3 className="text-white font-medium mb-4 md:mb-6 text-sm md:text-base">Sports</h3>
            <ul className="space-y-2 md:space-y-3">
              {["Football", "Cricket", "Basketball", "Badminton", "Tennis", "Volleyball"].map(
                (sport, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-white/50 hover:text-white transition-colors text-xs md:text-sm font-light inline-block"
                    >
                      {sport}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-medium mb-4 md:mb-6 text-sm md:text-base">Contact Us</h3>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-2 md:gap-3">
                <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#39ff14] flex-shrink-0 mt-0.5" />
                <span className="text-white/50 font-light text-xs md:text-sm leading-relaxed">
                  Ravet, Pune, Maharashtra
                </span>
              </li>
              <li className="flex items-center gap-2 md:gap-3">
                <Mail className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#39ff14] flex-shrink-0" />
                <span className="text-white/50 font-light text-xs md:text-sm">info@sportxclub.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-4 md:pt-6 flex flex-col-reverse md:flex-row justify-between items-center gap-3 md:gap-4">
          <p className="text-white/40 text-[10px] md:text-xs font-light text-center md:text-left">
            Designed and developed By <a href="https://www.syntiaro.com/" target="_blank" rel="noopener noreferrer" className="text-teal-400 font-normal hover:text-teal-300 transition-colors">SYNTIARO</a>
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <a href="#" className="text-white/40 hover:text-white text-[10px] md:text-xs transition-colors font-light whitespace-nowrap">
              Privacy Policy
            </a>
            <a href="#" className="text-white/40 hover:text-white text-[10px] md:text-xs transition-colors font-light whitespace-nowrap">
              Terms of Service
            </a>
            <a href="#" className="text-white/40 hover:text-white text-[10px] md:text-xs transition-colors font-light whitespace-nowrap">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
