"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-slate-900/80 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-b border-slate-800/50 py-3" : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Atif<span className="text-white">.dev</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm font-medium transition-colors hover:text-blue-400 ${
                  isActive ? "text-blue-400" : "text-slate-300"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-blue-400 rounded-full"
                  />
                )}
              </Link>
            );
          })}
          
          {/* Socials Desktop */}
          <div className="flex items-center space-x-4 pl-6 border-l border-slate-700">
            <a href="https://github.com/siddiquiatif17" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white transition-colors">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com/in/atifsiddiqui17" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-blue-500 transition-colors">
              <FaLinkedin size={20} />
            </a>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-200 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 glass border-t border-slate-700/50 flex flex-col items-center py-6 space-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-lg font-medium ${
                  pathname === link.href ? "text-blue-400" : "text-slate-200"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-6 pt-4 border-t border-slate-700/50 w-1/2 justify-center">
              <a href="https://github.com/siddiquiatif17" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-white">
                <FaGithub size={24} />
              </a>
              <a href="https://linkedin.com/in/atifsiddiqui17" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-blue-500">
                <FaLinkedin size={24} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
