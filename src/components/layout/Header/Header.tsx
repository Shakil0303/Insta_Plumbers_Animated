"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/constants/navigation";
import { cn } from "@/lib/cn";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

  // Detect scroll for header shadow enhancement
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Trigger entrance animation
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      <style jsx global>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(59, 130, 246, 0);
          }
        }

        .header-shimmer {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(59, 130, 246, 0.1) 50%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }

        .nav-link-active::before {
          content: '';
          position: absolute;
          left: 50%;
          top: -8px;
          width: 6px;
          height: 6px;
          background: var(--color-primary);
          border-radius: 50%;
          transform: translateX(-50%);
          animation: pulse-glow 2s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-3px);
          }
        }

        .logo-float:hover {
          animation: float 0.6s ease-in-out;
        }
      `}</style>

      <header
        className={cn(
          "sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-500",
          hasScrolled ? "shadow-lg border-b border-gray-100" : "shadow-sm"
        )}
      >
        <Container>
          <div className="flex items-center justify-between h-20">
            {/* Logo with fade-in and slide animation */}
            <Link
              href="/"
              className={cn(
                "flex items-center gap-3 transform transition-all duration-700 relative group",
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-8"
              )}
            >
              <div className="relative logo-float">
                <Image
                  src="/logo.svg"
                  alt="Insta Plumbers Logo"
                  width={150}
                  height={670}
                  priority
                  className="transition-all duration-300 group-hover:scale-105"
                />
                {/* Subtle glow on hover */}
                <div className="absolute inset-0 bg-blue-400/0 group-hover:bg-blue-400/10 blur-xl transition-all duration-300 -z-10 rounded-full" />
              </div>
            </Link>

            {/* Desktop Navigation with staggered animation */}
            <nav className="hidden md:flex items-center space-x-8">
              {NAV_LINKS.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-md font-medium transition-all duration-300 relative group py-2",
                    "transform hover:-translate-y-0.5",
                    pathname === link.href 
                      ? "text-primary nav-link-active" 
                      : "text-gray-900 hover:text-primary",
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-4"
                  )}
                  style={{
                    transitionDelay: isVisible ? `${index * 100 + 200}ms` : "0ms",
                  }}
                >
                  {link.label}
                  {/* Animated underline */}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-primary to-blue-400 transition-all duration-300 rounded-full",
                      pathname === link.href 
                        ? "w-full opacity-100"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                    )}
                  />
                  {/* Hover glow effect */}
                  <span
                    className={cn(
                      "absolute inset-0 bg-primary/5 rounded-lg transition-all duration-300 -z-10",
                      "scale-0 group-hover:scale-100"
                    )}
                  />
                </Link>
              ))}
            </nav>

            {/* CTA Button with fade-in and enhanced hover */}
            <Button
              variant="outline"
              className={cn(
                "hidden lg:block transform transition-all duration-700 relative overflow-hidden group",
                "hover:scale-105 hover:shadow-lg hover:border-primary",
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-8"
              )}
              style={{ transitionDelay: isVisible ? "600ms" : "0ms" }}
            >
              <span className="relative z-10 group-hover:text-dark transition-colors duration-300">
                Contact Us
              </span>
              {/* Shimmer effect on hover */}
              <span className="absolute inset-0 header-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>

            {/* Mobile Menu Button with animation */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={cn(
                "md:hidden p-2 text-gray-700 hover:text-primary rounded-lg",
                "transition-all duration-300 hover:scale-110 active:scale-95 hover:bg-gray-50",
                isVisible ? "opacity-100" : "opacity-0"
              )}
              aria-label="Toggle menu"
              style={{ transitionDelay: isVisible ? "400ms" : "0ms" }}
            >
              {/* Animated hamburger icon */}
              <div className="w-6 h-6 relative">
                <span
                  className={cn(
                    "absolute w-6 h-0.5 bg-current transition-all duration-300",
                    isMenuOpen
                      ? "top-1/2 rotate-45 -translate-y-1/2"
                      : "top-1 rotate-0"
                  )}
                />
                <span
                  className={cn(
                    "absolute top-1/2 w-6 h-0.5 bg-current -translate-y-1/2 transition-all duration-300",
                    isMenuOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
                  )}
                />
                <span
                  className={cn(
                    "absolute w-6 h-0.5 bg-current transition-all duration-300",
                    isMenuOpen
                      ? "top-1/2 -rotate-45 -translate-y-1/2"
                      : "bottom-1 rotate-0"
                  )}
                />
              </div>
            </button>
          </div>

          {/* Mobile Menu with slide-down animation */}
          <div
            className={cn(
              "md:hidden overflow-hidden transition-all duration-500 ease-in-out",
              isMenuOpen
                ? "max-h-[500px] opacity-100 border-t border-gray-200"
                : "max-h-0 opacity-0"
            )}
          >
            <nav className="flex flex-col py-4 space-y-1">
              {NAV_LINKS.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "text-base font-medium py-3 px-4 rounded-lg relative overflow-hidden group",
                    "transition-all duration-300",
                    "hover:bg-gray-50 hover:translate-x-2 hover:shadow-sm",
                    pathname === link.href
                      ? "text-primary bg-primary/5 font-semibold"
                      : "text-gray-700",
                    isMenuOpen
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-4"
                  )}
                  style={{
                    transitionDelay: isMenuOpen ? `${index * 50 + 100}ms` : "0ms",
                  }}
                >
                  {/* Active indicator */}
                  {pathname === link.href && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full" />
                  )}
                  
                  <span className="relative z-10">{link.label}</span>
                  
                  {/* Hover shine effect */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </Link>
              ))}
              
              {/* Mobile CTA Button */}
              <Button
                variant="outline"
                className={cn(
                  "mt-2 transition-all duration-300 hover:scale-105 hover:shadow-md",
                  isMenuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                )}
                style={{
                  transitionDelay: isMenuOpen
                    ? `${NAV_LINKS.length * 50 + 100}ms`
                    : "0ms",
                }}
              >
                Contact Us
              </Button>
            </nav>
          </div>
        </Container>
      </header>
    </>
  );
};