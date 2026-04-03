import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Link, useLocation } from "react-router";
import { useScroll as useScrollHook } from "../hooks/use-scroll";
import { AuthDialog } from "./auth-dialog";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Explore Turfs", path: "/venues" },
  { name: "How it works", path: "/tournaments" },
  { name: "Turf Onboarding", path: "/turf-onboarding" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { scrollY } = useScrollHook();
  const location = useLocation();

  const navbarBg = scrollY > 50 || location.pathname !== "/";

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          navbarBg
            ? "bg-black/80 backdrop-blur-xl border-b border-[#39ff14]/20 shadow-lg shadow-black/50"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link to="/">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center cursor-pointer relative"
              >
                <div className="text-3xl font-semibold tracking-wide" style={{ fontFamily: "'Baloo 2', cursive" }}>
                  <span className="text-white">Sport</span>
                  <span className="text-[#39ff14] relative inline-block mx-1">
                    <span className="relative z-10">x</span>
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="block w-[3px] h-[140%] bg-[#8bc34a] rotate-[25deg]"></span>
                    </span>
                  </span>
                  <span className="text-white">Club</span>
                </div>
              </motion.div>
            </Link>

            <div className="hidden xl:flex items-center gap-10">
              {NAV_LINKS.map((item, index) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors relative group uppercase tracking-[0.1em] ${
                      isActive ? "text-[#39ff14]" : "text-white/70 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                    >
                      {item.name}
                      <span
                        className={`absolute -bottom-1.5 left-0 h-0.5 bg-[#39ff14] transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </motion.div>
                  )}
                </NavLink>
              ))}
            </div>

            <div className="hidden xl:flex items-center gap-6">
              <motion.button
                onClick={() => setIsAuthOpen(true)}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="px-6 py-2 rounded-full border border-white/20 text-white hover:border-[#39ff14]/50 hover:bg-[#39ff14]/10 transition-all duration-300 font-medium tracking-wide text-sm uppercase"
              >
                Sign In
              </motion.button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden text-white hover:text-[#39ff14] transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden py-4 border-t border-white/10 bg-black/95 backdrop-blur-3xl absolute top-full left-0 w-full shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
            >
              <div className="flex flex-col gap-4 px-6 pb-6">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `text-lg font-medium transition-colors py-2 uppercase tracking-wide ${
                        isActive ? "text-[#39ff14]" : "text-white/80 hover:text-white"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
                <div className="pt-4 mt-2 border-t border-white/10 flex justify-center">
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsAuthOpen(true);
                    }}
                    className="px-8 py-3 rounded-full bg-[#39ff14]/10 border border-[#39ff14]/50 text-[#39ff14] hover:bg-[#39ff14] hover:text-black transition-all duration-300 font-semibold uppercase tracking-wide text-sm"
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.nav>

      <AuthDialog isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
}
