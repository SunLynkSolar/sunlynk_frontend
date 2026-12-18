"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ChevronRight, Mail, Phone } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSticky, setIsSticky] = useState(false);
  const pathname = usePathname();
  const isAmc = pathname?.startsWith("/solutions/solar-amc") ?? false;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  return (
    <>
      {/* Topbar */}
      <div className="bg-dark text-gray-300 text-xs py-2 px-4 md:px-8 flex justify-between items-center border-b border-gray-800">
        <div className="flex items-center gap-4">
          <a href="mailto:info@sunlynksolar.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <Mail size={14} className="text-primary" />
            <span>info@sunlynksolar.com</span>
          </a>
          <a href={isAmc ? "tel:+918573003002" : "tel:+918573003001"} className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <Phone size={14} className="text-primary" />
            <span>{isAmc ? "+91 8573003002" : "+91 8573003001"}</span>
          </a>
        </div>
        <div className="text-gray-400 hidden sm:flex ">
          <span>Working hours: 9:30 AM – 7:30 PM (Mondays Closed)</span>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`w-full bg-white transition-all duration-300 z-50 border-b border-gray-300 ${isSticky
          ? "fixed top-0 left-0 shadow-lg py-2"
          : "relative py-2"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="relative flex items-center">
            {isAmc ? (
              <Image
                src="/new_assets/solar-amc/sunlynksure-logo.webp"
                alt="SunLynkSure, the solar AMC service by SunLynk Solar"
                width={230}
                height={53}
                priority
                className="object-contain"
              />
            ) : (
              <Image
                src="/new_assets/logo.png"
                alt="SunLynk Solar Logo"
                width={200}
                height={100}
                priority
                className="object-contain"
              />
            )}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-md">
            <Link
              href="/"
              className={`font-semibold hover:text-primary transition-colors ${pathname === "/" ? "text-primary" : "text-gray-800"
                }`}
            >
              Home
            </Link>

            {/* Our Offerings Dropdown */}
            <div className="relative group pb-2 -mb-2">
              <button className="flex items-center gap-1 font-semibold text-gray-800 hover:text-primary transition-colors py-2">
                <span>Solar Solutions</span>
                <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-xl rounded-md border border-gray-100 py-2 w-56 transition-all duration-200">
                <Link href="/solutions/residential" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-semibold">
                  Residential
                </Link>
                <Link href="/solutions/commercial" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-semibold">
                  Commercial
                </Link>
                <Link href="/solutions/housing-societies" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-semibold">
                  Housing Societies
                </Link>
                <Link href="/solutions/solar-amc" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-semibold border-t border-gray-50 mt-1 pt-2">
                  Solar Services & AMC
                </Link>
              </div>
            </div>

            {/* Solar Solutions Dropdown */}
            <div className="relative group pb-2 -mb-2">
              <button className="flex items-center gap-1 font-semibold text-gray-800 hover:text-primary transition-colors py-2">
                <span>Solar Systems</span>
                <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-xl rounded-md border border-gray-100 py-2 w-56 transition-all duration-200">
                {/* <Link href="/solutions/energy-storage-solutions" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-semibold">
                  Off-Grid Solar
                </Link> */}
                <Link href="/on-grid-solar" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-semibold">
                  On Grid Solar
                </Link>
                <Link href="/hybrid-solar" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-semibold">
                  Hybrid solar
                </Link>
              </div>
            </div>

            {/* More Dropdown */}
            <div className="relative group pb-2 -mb-2">
              <button className="flex items-center gap-1 font-semibold text-gray-800 hover:text-primary transition-colors py-2">
                <span>More</span>
                <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-xl rounded-md border border-gray-100 py-2 w-56 transition-all duration-200">
                <Link href="/support/warranty" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-medium">
                  Warranty Claims
                </Link>
                <Link href="/solar-insurance" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-medium">
                  Solar Insurance
                </Link>

                <Link href="/blog" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-medium border-t border-gray-50 mt-1 pt-2">
                  Blog
                </Link>
                <Link href="/faqs" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-medium">
                  FAQs
                </Link>
                <Link href="/#solar-calculator" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-medium">
                  Solar Savings Calculator
                </Link>
                <Link href="/solar-glossary" className="block px-4 py-2 hover:bg-gray-1000 text-sm text-gray-700 hover:text-primary font-medium">
                  Solar Glossary
                </Link>
              </div>
            </div>

            <Link
              href="/about"
              className={`font-semibold hover:text-primary transition-colors ${pathname === "/about" ? "text-primary" : "text-gray-800"
                }`}
            >
              About us
            </Link>
            <Link
              href="/careers"
              className={`font-semibold hover:text-primary transition-colors ${pathname === "/careers" ? "text-primary" : "text-gray-800"
                }`}
            >
              Careers
            </Link>
            <Link
              href="/contact"
              className={`font-bold text-sm px-5 py-2 rounded-md transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 ml-2 ${pathname === "/contact"
                ? "bg-primary-hover text-white"
                : "bg-primary hover:bg-primary-hover text-white"
                }`}
            >
              Contact us
            </Link>
          </nav>

          {/* Toggle Mobile Menu */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-gray-800 hover:text-primary transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 absolute top-full left-0 w-full shadow-xl z-50 py-4 max-h-[85vh] overflow-y-auto">
            <div className="flex flex-col px-6 gap-3">
              <Link href="/" className="py-2 border-b border-gray-50 font-semibold text-gray-800">
                Home
              </Link>

              {/* Our Offerings mobile */}
              <div className="border-b border-gray-50 py-2">
                <button
                  onClick={() => toggleDropdown("offerings")}
                  className="flex justify-between items-center w-full font-semibold text-gray-800"
                >
                  <span>Solar Solutions</span>
                  <ChevronDown size={18} className={`transform transition-transform ${activeDropdown === "offerings" ? "rotate-180" : ""}`} />
                </button>
                {activeDropdown === "offerings" && (
                  <div className="pl-4 mt-2 flex flex-col gap-2 text-sm text-gray-700">
                    <Link href="/solutions/residential" className="py-1">Residential</Link>
                    <Link href="/solutions/commercial" className="py-1">Commercial</Link>
                    <Link href="/solutions/housing-societies" className="py-1">Housing Societies</Link>
                    <Link href="/solutions/solar-amc" className="py-1 border-t border-gray-50 pt-2 mt-1">Solar Services & AMC</Link>
                  </div>
                )}
              </div>

              {/* Solar Solutions mobile */}
              <div className="border-b border-gray-50 py-2">
                <button
                  onClick={() => toggleDropdown("solutions")}
                  className="flex justify-between items-center w-full font-semibold text-gray-800"
                >
                  <span>Solar Systems</span>
                  <ChevronDown size={18} className={`transform transition-transform ${activeDropdown === "solutions" ? "rotate-180" : ""}`} />
                </button>
                {activeDropdown === "solutions" && (
                  <div className="pl-4 mt-2 flex flex-col gap-2 text-sm text-gray-700">
                    {/* <Link href="/solutions/energy-storage-solutions" className="py-1">Off-Grid Solar</Link> */}
                    <Link href="/on-grid-solar" className="py-1">On Grid Solar</Link>
                    <Link href="/hybrid-solar" className="py-1">Hybrid solar</Link>
                  </div>
                )}
              </div>

              {/* More mobile */}
              <div className="border-b border-gray-50 py-2">
                <button
                  onClick={() => toggleDropdown("more")}
                  className="flex justify-between items-center w-full font-semibold text-gray-800"
                >
                  <span>More</span>
                  <ChevronDown size={18} className={`transform transition-transform ${activeDropdown === "more" ? "rotate-180" : ""}`} />
                </button>
                {activeDropdown === "more" && (
                  <div className="pl-4 mt-2 flex flex-col gap-2 text-sm text-gray-700">
                    <Link href="/support/warranty" className="py-1">Warranty Claims</Link>
                    <Link href="/solar-insurance" className="py-1">Solar Insurance</Link>
                    <Link href="/blog" className="py-1 border-t border-gray-50 pt-2 mt-1">Blog</Link>
                    <Link href="/faqs" className="py-1">FAQs</Link>
                    <Link
                      href="/#solar-calculator"
                      className="py-1"
                      onClick={() => {
                        setIsOpen(false);
                        setActiveDropdown(null);
                      }}
                    >
                      Solar Savings Calculator
                    </Link>
                    <Link href="/solar-glossary" className="py-1">Solar Glossary</Link>
                  </div>
                )}
              </div>

              <Link href="/about" className="py-2 border-b border-gray-50 font-semibold text-gray-800">
                About us
              </Link>
              <Link href="/careers" className="py-2 border-b border-gray-50 font-semibold text-gray-800">
                Careers
              </Link>
              <Link href="/contact" className="py-2 border-b border-gray-50 font-semibold text-gray-800">
                Contact us
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
