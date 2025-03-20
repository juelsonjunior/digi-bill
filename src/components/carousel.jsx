"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils"; // Função utilitária para classes CSS

const slides = [
  {
    title: "Experience Pure Sound – Your Perfect Headphones Awaits!",
    subtitle: "Limited Time Offer 30% Off",
    button: "Buy now",
    image: "/headphone1.png",
  },
  {
    title: "Discover the Future of Audio – Crystal Clear & Powerful!",
    subtitle: "Exclusive Deal for Music Lovers",
    button: "Shop now",
    image: "/headphone2.png",
  },
  {
    title: "Feel the Beat – Immerse Yourself in Sound!",
    subtitle: "Best Sound Quality Guaranteed",
    button: "Explore",
    image: "/headphone3.png",
  },
];

export function AutoCarousel() {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);

  // Troca automática de slides a cada 5s
  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => timeoutRef.current && clearTimeout(timeoutRef.current);
  }, [current]);

  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden">
      {/* Container do Slider */}
      <div className="relative w-full h-[400px] md:h-[450px] bg-gray-100 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex flex-col md:flex-row items-center justify-between px-8 md:px-16"
          >
            <div className="max-w-lg text-center md:text-left">
              <p className="text-sm text-orange-500 font-semibold">{slides[current].subtitle}</p>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-800">{slides[current].title}</h2>
              <button className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-lg text-lg shadow-lg">
                {slides[current].button}
              </button>
            </div>
            <img
              src={slides[current].image}
              alt="Headphone"
              className="w-48 md:w-72 object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicadores */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={cn(
              "w-2 h-2 rounded-full transition-all cursor-pointer",
              index === current ? "bg-orange-500 scale-125" : "bg-gray-300"
            )}
          />
        ))}
      </div>
    </div>
  );
}
