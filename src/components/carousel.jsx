"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { db } from "@/service/firebase";
import { doc, getDoc } from "firebase/firestore";

export function AutoCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000, stopOnInteraction: false }),
  ]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    const loadCarouselData = async () => {
      try {
        const carouselRef = doc(db, "config", "carousel");
        const carouselSnap = await getDoc(carouselRef);
        if (carouselSnap.exists()) {
          const slidesData = carouselSnap.data().slides || [];
          // Garantir que as imagens tenham o caminho correto
          const formattedSlides = slidesData.map(slide => ({
            ...slide,
            image: slide.image.startsWith('/') ? slide.image : `/carousel/${slide.image}`
          }));
          setSlides(formattedSlides);
        }
      } catch (error) {
        console.error("Erro ao carregar dados do carrossel:", error);
      }
    };

    loadCarouselData();
  }, []);

  // Atualiza o índice do carrossel quando ele muda
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Listener para mudança de slide
  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect(); // Garante que o índice está correto ao montar
  }, [emblaApi, onSelect]);

  if (slides.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Container do carrossel */}
      <div
        className="relative rounded-lg bg-gray-100 dark:bg-gray-900 overflow-hidden py-8 px-5"
        ref={emblaRef}
      >
        <div className="flex">
          {slides.map(({ title, subtitle, button, image }, index) => (
            <div key={index} className="flex-none w-full">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row items-center justify-between p-6 md:p-10"
              >
                {/* Text Section */}
                <div className="max-w-lg flex flex-col justify-center text-center md:text-left md:h-[210px]">
                  <p className="text-orange-600 font-medium text-sm md:text-base">
                    {subtitle}
                  </p>
                  <h2 className="text-2xl md:text-4xl font-bold text-gray-800 dark:text-white leading-tight mt-2">
                    {title}
                  </h2>
                  <div className="mt-6 flex flex-col md:flex-row items-center gap-4">
                    <Button className="px-10 py-3 text-sm rounded-full">
                      {button}
                    </Button>
                    <a
                      href="#"
                      className="text-gray-600 dark:text-gray-300 font-medium hover:underline flex items-center gap-2"
                    >
                      Saber mais <span>&rarr;</span>
                    </a>
                  </div>
                </div>

                {/* Image Section */}
                <div className="flex justify-center md:justify-end w-full h-auto md:h-[150px]">
                  {image ? (
                    <Image
                      src={image}
                      alt={title || "Imagem do produto"}
                      width={400}
                      height={400}
                      className="w-auto max-w-full h-auto max-h-full object-contain drop-shadow-lg"
                    />
                  ) : (
                    <div className="w-40 h-40 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400">Sem imagem</span>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Indicators */}
      <div className="flex justify-center mt-4 space-x-2">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`h-2 w-2 rounded-full transition-all duration-300 cursor-pointer ${activeIndex === index ? "bg-orange-500 w-3" : "bg-gray-300"
              }`}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>
    </div>
  );
}
