"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";

// --- Correct Image Order Based on Your Mapping ---
const BACKGROUND_IMAGES = [
  "/images/homepage/sliderimage1.jpg", // Learning Journey
  "/images/homepage/sliderimage2.jpg", // Hiring Simplified
  "/images/homepage/sliderimage3.jpg", // Quiz Excellence
  "/images/homepage/sliderimage4.jpg", // Skill Assessment
];

const SLIDE_INTERVAL = 5000; // 5 seconds

export default function HomePage() {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="relative">

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative w-full h-[100vh] overflow-hidden">
          {BACKGROUND_IMAGES.map((src, index) => (
            <div
              key={index}
              className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1500 ${
                bgIndex === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={src}
                alt={`background slide ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover brightness-110"
              />

              {/* ---------- TEXT PER SLIDE ---------- */}

              {/* Default Left-Aligned Block */}
              {index !== 1 && (
                <div className="absolute top-20 left-10 z-20">
                  {/* sliderimage1.jpg → Learning Journey */}
                  {index === 0 && (
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-gray-500 to-yellow-400 bg-clip-text text-transparent">
                      Learning Journey
                    </h1>
                  )}

                  {/* sliderimage3.jpg → Quiz Excellence */}
                  {index === 2 && (
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-gray-500 to-yellow-400 bg-clip-text text-transparent">
                      Quiz Excellence
                    </h1>
                  )}

                  {/* sliderimage4.jpg → Skill Assessment */}
                  {index === 3 && (
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-gray-500 to-yellow-400 bg-clip-text text-transparent">
                      Skill Assessment
                    </h1>
                  )}
                </div>
              )}

              {/* ---------- Centered Block (ONLY for Hiring Simplified) ---------- */}
              {index === 1 && (
                <div className="absolute top-20 left-1/2 -translate-x-1/2 text-center z-20 w-full">
                  <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-gray-500 to-yellow-400 bg-clip-text text-transparent">
                    Hiring Simplified
                  </h1>
                </div>
              )}
            </div>
          ))}

          {/* Slider Dots */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
            {BACKGROUND_IMAGES.map((_, index) => (
              <button
                key={index}
                onClick={() => setBgIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  bgIndex === index ? "bg-red-600 w-8" : "bg-gray-300 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </section>

      </div>

      {/* ---------- REST OF PAGE ---------- */}
      <div className="bg-white relative z-10 pt-10">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
