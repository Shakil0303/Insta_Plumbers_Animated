"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { cn } from "@/lib/cn";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.1);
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

        @keyframes bounce-subtle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes glow-pulse {
          0%, 100% {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
          }
          50% {
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.6);
          }
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-pulse-slow-delayed {
          animation: pulse-slow 4s ease-in-out infinite 2s;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-bounce-subtle {
          animation: bounce-subtle 2s ease-in-out infinite;
        }

        .button-shimmer {
          background: linear-gradient(
            90deg,
            var(--color-primary) 0%,
            var(--color-primary) 40%,
            rgba(255, 255, 255, 0.8) 50%,
            var(--color-primary) 60%,
            var(--color-primary) 100%
          );
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }

        .glow-on-hover {
          animation: glow-pulse 2s ease-in-out infinite;
        }
      `}</style>

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/30 to-white" id="hero">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px] md:min-h-[calc(100vh-5rem)]">
          {/* Left Content Section */}
          <div className="bg-white flex items-center relative z-10">
            <Container className="py-8 md:py-24 text-center lg:text-left">
              {/* Main Heading with staggered animation */}
              <h1 className="text-3xl md:text-5xl font-bold leading-tight text-dark">
                <span
                  className={cn(
                    "inline-block transform transition-all duration-700 ease-out",
                    isVisible
                      ? "opacity-100 translate-y-0 rotate-0"
                      : "opacity-0 -translate-y-8 -rotate-3"
                  )}
                >
                  <span className="inline-block animate-bounce-subtle">🚿</span> Plumbing Emergency?
                </span>
                <br />
                <span
                  className={cn(
                    "text-primary inline-block transform transition-all duration-700 ease-out relative",
                    isVisible
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 -translate-y-8 scale-95"
                  )}
                  style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}
                >
                  Get Help in Minutes.
                  {/* Underline animation */}
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary to-blue-400 rounded-full transform origin-left scale-x-0 animate-[scale-x_1s_ease-out_0.8s_forwards]" 
                    style={{ animation: isVisible ? "scale-x 1s ease-out 0.8s forwards" : "none" }}
                  />
                </span>
              </h1>

              {/* Description with fade-in */}
              <p
                className={cn(
                  "mt-6 text-gray-600 max-w-xl mx-auto lg:mx-0 text-lg",
                  "transform transition-all duration-700 ease-out",
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: isVisible ? "400ms" : "0ms" }}
              >
                Book a trusted, local plumber near you - available 24/7 with instant
                response and up-front pricing. No delays. No surprises.
              </p>

              {/* CTA Buttons with staggered animation */}
              <div
                className={cn(
                  "mt-8 flex flex-wrap justify-center lg:justify-start gap-4",
                  "transform transition-all duration-700 ease-out",
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: isVisible ? "800ms" : "0ms" }}
              >
                <Button 
                  className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95 button-shimmer relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get Instant Help
                    <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </Button>
                <Button
                  variant="outline"
                  className="transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 hover:border-primary hover:text-dark group"
                >
                  <span className="flex items-center gap-2">
                    Book a Plumber Now
                    <span className="transform transition-transform duration-300 group-hover:rotate-12">📞</span>
                  </span>
                </Button>
              </div>
            </Container>
          </div>

          {/* Right Image Section */}
          <div
            className={cn(
              "relative hidden lg:block overflow-hidden",
              "transform transition-all duration-1000 ease-out",
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            )}
            style={{ 
              transitionDelay: isVisible ? "300ms" : "0ms",
              transform: `translateX(${isVisible ? mousePosition.x * 0.5 : 0}px) translateY(${isVisible ? mousePosition.y * 0.5 : 0}px)`
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white/20 z-10" />         
            <Image
              src="/images/hero.png"
              alt="Professional plumber"
              fill
              priority
              className={cn(
                "object-cover transition-all duration-700 ease-out",
                isVisible ? "scale-100" : "scale-110"
              )}
            />
          </div>
        </div>
      </section>
    </>
  );
}