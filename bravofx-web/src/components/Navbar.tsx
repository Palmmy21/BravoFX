"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#070b14]/80 backdrop-blur-md border-b border-brand-silver/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src="/BV logo.png" alt="BravoFx Logo" className="h-10 w-auto object-contain" />
          <span className="text-2xl font-bold tracking-tight text-white">
            Bravo<span className="text-brand-primary">Fx</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-brand-silver font-medium">
          <Link href="/#home" className="hover:text-white transition-colors">หน้าหลัก</Link>
          <Link href="/#courses" className="hover:text-white transition-colors">คอร์สเรียน</Link>
          <Link href="/#reviews" className="hover:text-white transition-colors">ผลลัพธ์</Link>
          <Link href="/indicator" className="hover:text-white transition-colors flex items-center">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
            </span>
            โค้ด Indicator
          </Link>
        </nav>

        <div className="hidden md:block">
          <a
            href="#"
            className="px-6 py-2.5 rounded-full bg-brand-primary text-white font-semibold hover:bg-brand-primary-hover shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all"
          >
            สอบถาม/สมัครเรียน
          </a>
        </div>

        <button
          className="md:hidden text-brand-silver"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-[#070b14] border-b border-brand-silver/10 p-6 flex flex-col gap-4 shadow-xl"
        >
          <Link href="/#home" className="text-brand-silver hover:text-white text-lg" onClick={() => setMobileMenuOpen(false)}>หน้าหลัก</Link>
          <Link href="/#courses" className="text-brand-silver hover:text-white text-lg" onClick={() => setMobileMenuOpen(false)}>คอร์สเรียน</Link>
          <Link href="/#reviews" className="text-brand-silver hover:text-white text-lg" onClick={() => setMobileMenuOpen(false)}>ผลลัพธ์</Link>
          <Link href="/indicator" className="text-brand-primary font-medium hover:text-brand-primary-hover text-lg" onClick={() => setMobileMenuOpen(false)}>
            โค้ด Indicator
          </Link>
          <a
            href="#"
            className="mt-4 px-6 py-3 rounded-xl bg-brand-primary text-white text-center font-semibold hover:bg-brand-primary-hover"
          >
            สอบถาม/สมัครเรียน
          </a>
        </motion.div>
      )}
    </header>
  );
}
