"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { cn } from "@/lib/cn";

export function WhyChooseUs() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -100px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const features = [
    {
      icon: "/images/Experience.svg",
      alt: "Experience",
      text: "Min. 5 Years",
      subtext: "Experience",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: "/images/Verified.svg",
      alt: "Verified",
      text: "Vetted &",
      subtext: "Verified",
      color: "from-green-400 to-green-600",
    },
    {
      icon: "/images/Fullyinsured.svg",
      alt: "Insured",
      text: "Fully",
      subtext: "Insured",
      color: "from-purple-400 to-purple-600",
    },
  ];

  return (
    <>
      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes pulse-ring {
          0% {
            transform: scale(0.95);
            opacity: 1;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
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

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .pulse-ring {
          animation: pulse-ring 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
        }

        .button-shimmer {
          background: linear-gradient(
            90deg,
            white 0%,
            white 40%,
            rgba(59, 130, 246, 0.3) 50%,
            white 60%,
            white 100%
          );
          background-size: 200% 100%;
        }

        .button-shimmer:hover {
          animation: shimmer 2s ease-in-out infinite;
        }

        .feature-card-glow {
          position: relative;
        }

        .feature-card-glow::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 1rem;
          padding: 2px;
          background: linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .feature-card-glow:hover::before {
          opacity: 1;
        }
      `}</style>

      <section ref={sectionRef} className="w-full overflow-hidden">
        {/* Mobile Layout */}
        <div className="lg:hidden">
          {/* Title Section */}
          <div className="bg-white py-8 relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
            
            <Container className="px-4 text-center relative z-10">
              <h2
                className={cn(
                  "text-3xl font-bold text-dark-900 relative inline-block",
                  "transform transition-all duration-700 ease-out",
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-8"
                )}
              >
                Why Choose <br /> InstaPlumbers?
                {/* Decorative underline */}
                <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-primary to-blue-400 rounded-full" />
              </h2>
            </Container>
          </div>

          {/* Features Section */}
          <div className="bg-primary py-8 relative overflow-hidden">
            {/* Animated background circles */}
            <div className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full blur-2xl animate-pulse" />
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
            
            <Container className="px-4 relative z-10">
              <div className="flex justify-around items-start mb-8">
                {features.map((feature, index) => (
                  <div
                    key={feature.alt}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={cn(
                      "flex flex-col items-center gap-3 relative",
                      "transform transition-all duration-700 ease-out",
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-12"
                    )}
                    style={{
                      transitionDelay: isVisible ? `${200 + index * 150}ms` : "0ms",
                    }}
                  >
                    {/* Pulse ring effect */}
                    {hoveredIndex === index && (
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white/30 rounded-full pulse-ring" />
                    )}
                    
                    <div className={cn(
                      "w-16 h-16 flex items-center justify-center relative",
                      "transform transition-all duration-300",
                      hoveredIndex === index ? "scale-110 rotate-6" : "scale-100 rotate-0"
                    )}>
                      <div className={cn(
                        "absolute inset-0 bg-gradient-to-br rounded-full opacity-0 transition-opacity duration-300",
                        feature.color,
                        hoveredIndex === index && "opacity-20"
                      )} />
                      <Image
                        src={feature.icon}
                        alt={feature.alt}
                        width={48}
                        height={48}
                        className="relative z-10"
                      />
                    </div>
                    <p className="text-white text-sm font-medium text-center leading-tight">
                      {feature.text} <br /> {feature.subtext}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className={cn(
                  "flex justify-center",
                  "transform transition-all duration-700 ease-out",
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: isVisible ? "650ms" : "0ms" }}
              >
                <Button className="bg-white text-primary hover:bg-gray-100 transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 button-shimmer relative overflow-hidden group">
                  <span className="relative z-10">Learn More</span>
                  <span className="absolute right-4 transform transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Button>
              </div>
            </Container>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid grid-cols-3 min-h-[260px]">
          {/* Left Section - Title */}
          <div className="bg-dark-900 flex items-center overflow-hidden relative">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-blue-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
              </div>
            </div>
            
            <Container className="py-12 text-left relative z-10">
              <h2
                className={cn(
                  "text-4xl font-bold mb-6 text-white relative",
                  "transform transition-all duration-700 ease-out",
                  isVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-12"
                )}
              >
                Why Choose <br /> 
                <span className="inline-block animate-float">InstaPlumbers?</span>
                {/* Decorative line */}
                <span className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-primary to-blue-400 rounded-full" />
              </h2>
              <Button
                variant="primary"
                className={cn(
                  "sm:variant-outline transform transition-all duration-700 ease-out hover:scale-105 hover:shadow-2xl active:scale-95 group relative overflow-hidden",
                  isVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-12"
                )}
                style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}
              >
                <span className="relative z-10">Learn More</span>
                <span className="absolute inset-0 bg-white/10 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                <span className="absolute right-4 transform transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Button>
            </Container>
          </div>

          {/* Right Section - Features */}
          <div className="bg-primary col-span-2 flex flex-col items-start py-12 overflow-hidden relative">
            {/* Animated background decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse" />
            
            <Container className="px-4 relative z-10">
              <div className="grid grid-cols-3 gap-8 md:gap-40 text-white">
                {features.map((feature, index) => (
                  <div
                    key={feature.alt}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={cn(
                      "flex flex-col items-center gap-3 relative feature-card-glow",
                      "transform transition-all duration-700 ease-out cursor-pointer",
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-12"
                    )}
                    style={{
                      transitionDelay: isVisible ? `${300 + index * 150}ms` : "0ms",
                    }}
                  >
                    {/* Pulse ring effect on hover */}
                    {hoveredIndex === index && (
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white/30 rounded-full pulse-ring" />
                    )}
                    
                    {/* Background glow */}
                    <div className={cn(
                      "absolute inset-0 bg-gradient-to-br rounded-2xl opacity-0 transition-all duration-300 blur-xl",
                      feature.color,
                      hoveredIndex === index && "opacity-30"
                    )} />
                    
                    <div className={cn(
                      "transform transition-all duration-300 relative z-10 p-4 rounded-2xl",
                      hoveredIndex === index ? "scale-110 rotate-6 bg-white/10" : "scale-100 rotate-0"
                    )}>
                      <Image
                        src={feature.icon}
                        alt={feature.alt}
                        width={48}
                        height={48}
                      />
                    </div>
                    <p className={cn(
                      "text-lg font-medium text-center relative z-10 transition-all duration-300",
                      hoveredIndex === index && "scale-105"
                    )}>
                      {feature.text} <br /> {feature.subtext}
                    </p>
                    
                    {/* Checkmark badge on hover */}
                    {hoveredIndex === index && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-bounce-subtle">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Container>
          </div>
        </div>
      </section>
    </>
  );
}