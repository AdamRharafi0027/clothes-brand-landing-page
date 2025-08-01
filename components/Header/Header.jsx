"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["home", "products", "about", "contact"];

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 shadow-md backdrop-blur-md bg-white text-black"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center space-x-3 cursor-pointer select-none"
        >
          <Link href={"/"} className="flex items-center space-x-2">
            <span className="text-2xl font-extrabold tracking-wide text-black">
              [YourBrand]
            </span>
          </Link>
        </motion.div>

        {/* Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="hidden md:flex space-x-10 text-sm font-semibold tracking-wide"
        >
          {navItems.map((section) => (
            <Link
              key={section}
              href={`#${section}`}
              className="text-lg transition-colors hover:text-gray-600"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Link>
          ))}
        </motion.nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <Link
            href="#products"
            className="hidden sm:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold bg-black text-white shadow-lg transition-transform transform hover:scale-105"
          >
            Shop Now
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className="cursor-pointer md:hidden p-2 rounded-md text-black focus:outline-none transition-transform"
          >
            {menuOpen ? <X size={34} /> : <Menu size={34} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden backdrop-blur-md shadow-md bg-white"
          >
            <ul className="flex flex-col px-6 py-4 space-y-4 text-center text-black">
              {navItems.map((section) => (
                <li key={section}>
                  <Link
                    href={`#${section}`}
                    onClick={() => setMenuOpen(false)}
                    className="block text-lg font-semibold hover:text-gray-600"
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#products"
                  onClick={() => setMenuOpen(false)}
                  className="inline-block px-6 py-2 rounded-full text-sm font-semibold bg-black text-white shadow-lg transition-transform transform hover:scale-105"
                >
                  Shop Now
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
