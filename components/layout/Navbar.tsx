"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = usePathname();

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Decorations", link: "/decorations" },
    { name: "DJ Setups", link: "/dj-setups" },
    { name: "Ideas", link: "/ideas" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <nav
      className="
      sticky top-0 z-50
      bg-white/80
      backdrop-blur-xl
      border-b border-[#D4AF37]/20
      shadow-sm
      "
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="/">
          <h1 className="text-3xl font-bold text-[#D4AF37]">
            Kalyan
          </h1>

          <p className="text-xs tracking-[3px] text-gray-600">
            DJ SOUNDS & EVENTS
          </p>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">

          {navItems.map((item) => (
            <li key={item.link}>
              <a
                href={item.link}
                className={`
                  relative font-medium transition
                  hover:text-[#D4AF37]
                  ${
                    pathname === item.link
                      ? "text-[#D4AF37]"
                      : "text-gray-700"
                  }
                `}
              >
                {item.name}

                {pathname === item.link && (
                  <span className="absolute left-0 -bottom-2 w-full h-[2px] bg-[#D4AF37]" />
                )}
              </a>
            </li>
          ))}

        </ul>

        {/* WhatsApp Desktop */}
        <a
          href="https://wa.me/918125113113"
          target="_blank"
          className="
          hidden md:block
          bg-[#D4AF37]
          text-white
          px-6 py-3
          rounded-xl
          font-medium
          hover:opacity-90
          transition
          "
        >
          WhatsApp
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-gray-800"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#D4AF37]/20">

          <div className="flex flex-col px-6 py-4">

            {navItems.map((item) => (
              <a
                key={item.link}
                href={item.link}
                className={`
                  py-3 border-b border-gray-100
                  ${
                    pathname === item.link
                      ? "text-[#D4AF37] font-semibold"
                      : "text-gray-700"
                  }
                `}
              >
                {item.name}
              </a>
            ))}

            <a
              href="https://wa.me/918125113113"
              target="_blank"
              className="
              mt-4
              bg-[#D4AF37]
              text-white
              text-center
              py-3
              rounded-xl
              "
            >
              WhatsApp
            </a>

          </div>

        </div>
      )}
    </nav>
  );
}