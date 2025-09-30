import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md transition-all duration-300 ${
        scrolled ? "bg-gray-900/95 shadow-lg" : "bg-gray-900/85"
      }`}
      role="banner"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <a
          href="/"
          className="inline-flex items-center gap-3 text-green-400 hover:text-green-300"
        >
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M3 12c0-5 4-9 9-9v18c-5 0-9-4-9-9z" fill="#10B981" />
            <path
              d="M12 3c5 0 9 4 9 9s-4 9-9 9V3z"
              fill="#064E3B"
              opacity="0.12"
            />
          </svg>
          <span className="font-bold text-lg tracking-tight">BullByte</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-gray-200">
          <a
            className="hover:text-green-400 transition-colors"
            href="#how-it-works"
          >
            How it works
          </a>
          <a className="hover:text-green-400 transition-colors" href="#pricing">
            Pricing
          </a>
          <a className="hover:text-green-400 transition-colors" href="#about">
            About
          </a>
          <a className="hover:text-green-400 transition-colors" href="#faq">
            FAQ
          </a>
          <a className="hover:text-green-400 transition-colors" href="#contact">
            Contact
          </a>
        </nav>

        {/* CTAs */}
        {/* <a
          href="#get-started"
          className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          aria-label="Get started with BullByte"
        >
          {" "}
          Get Started
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 12h14M13 5l7 7-7 7"
            />
          </svg>
        </a> */}

         <NavLink
                        to="/auth"
                        className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        aria-label="Get started with BullByte"
                      >
                        Get started
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 12h14M13 5l7 7-7 7"
                          />
                        </svg>
                      </NavLink>

        {/* Mobile toggle */}
        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-200 hover:text-green-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((s) => !s)}
        >
          <span className="sr-only">Toggle menu</span>
          {/* Icon */}
          <svg
            className={`w-6 h-6 transition-transform ${
              open ? "rotate-90" : ""
            }`}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
          >
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-[max-height,opacity,transform] duration-300 px-4 ${
          open
            ? "max-h-[480px] opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-2"
        }`}
        aria-hidden={!open}
      >
        <div className="flex flex-col gap-3 pb-4 border-t border-gray-800/60">
          <a
            className="block px-3 py-2 rounded-md text-gray-200 hover:bg-gray-800/60"
            href="#how-it-works"
            onClick={() => setOpen(false)}
          >
            How it works
          </a>
          <a
            className="block px-3 py-2 rounded-md text-gray-200 hover:bg-gray-800/60"
            href="#pricing"
            onClick={() => setOpen(false)}
          >
            Pricing
          </a>
          <a
            className="block px-3 py-2 rounded-md text-gray-200 hover:bg-gray-800/60"
            href="#about"
            onClick={() => setOpen(false)}
          >
            About
          </a>
          <a
            className="block px-3 py-2 rounded-md text-gray-200 hover:bg-gray-800/60"
            href="#faq"
            onClick={() => setOpen(false)}
          >
            FAQ
          </a>
          <a
            className="block px-3 py-2 rounded-md text-gray-200 hover:bg-gray-800/60"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Contact
          </a>

          <div className="flex flex-col gap-2 pt-2">
            <a
              className="w-full text-center px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium"
              href="#get-started"
              onClick={() => setOpen(false)}
            >
              Get started
            </a>
            <a
              className="w-full text-center px-4 py-2 rounded-md border border-gray-800 text-gray-200 hover:bg-gray-800/60"
              href="#signin"
              onClick={() => setOpen(false)}
            >
              Sign in
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
