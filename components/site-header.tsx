"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X, Info, Home, Briefcase, PenLine } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", link: "/", icon: <Home size={18} /> },
    { name: "About Us", link: "/about", icon: <Info size={18} /> },
    { name: "Services", link: "/services", icon: <Briefcase size={18} /> },
    { name: "Blog", link: "/blog", icon: <PenLine size={18} /> },
  ];

  const isActive = (link: string) => pathname === link;

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      <nav
        className="
          flex items-center justify-between
          w-full md:w-4/5 lg:w-3/5 xl:w-1/2 mx-auto
          bg-white/70 backdrop-blur-md shadow-lg
          rounded-b-2xl border-b border-gray-200
          px-6 py-3 drop-shadow-xl transition-all duration-300
        "
      >
        {/* Logo */}
        <Link href="/" className="transition-transform hover:scale-105">
          <Image
            src="/images/newlogo.png"
            alt="SkillKwiz Logo"
            width={160}
            height={48}
            className="h-14 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">
          {navItems.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              className={`flex items-center gap-2 px-5 py-2 rounded-2xl text-sm font-medium transition-all
              
              ${
                isActive(item.link)
                  ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400 text-white shadow-lg scale-105 border border-white/40"
                  : "text-gray-700 hover:text-blue-600"
              }
            `}
            >
              {/* Icon */}
              <span
                className={`${
                  isActive(item.link) ? "text-white" : "text-gray-700"
                }`}
              >
                {item.icon}
              </span>

              {/* Label */}
              <span>{item.name}</span>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800 focus:outline-none p-2 rounded-lg shadow hover:bg-blue-100"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-b-2xl md:hidden">
            <div className="flex flex-col items-center py-4">
              {navItems.map((item) => (
                <Link
                  key={item.link}
                  href={item.link}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-3 w-4/5 justify-center py-3 rounded-lg font-semibold transition-all
                  ${
                    isActive(item.link)
                      ? "bg-blue-100 text-blue-600"
                      : "text-gray-800 hover:bg-blue-50 hover:text-blue-600"
                  }
                `}
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
