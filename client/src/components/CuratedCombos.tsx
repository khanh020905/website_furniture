"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&h=700&fit=crop",
    title: "BỘ SƯU TẬP\nĐẶC BIỆT",
    subtitle: "Chỉ Từ 9.990.000đ",
  },
  {
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=700&fit=crop",
    title: "NỘI THẤT\nVĂN PHÒNG",
    subtitle: "Giảm Đến 30%",
  },
  {
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=700&fit=crop",
    title: "KHÔNG GIAN\nSỐNG HIỆN ĐẠI",
    subtitle: "Bộ Sưu Tập Mới 2026",
  },
];

export default function CuratedCombos() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section ref={ref} className="py-20 md:py-28 bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden h-[400px] md:h-[500px]"
        >
          {/* Background Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <Image
                src={slides[current].image}
                alt={slides[current].title}
                fill
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-12">
            {/* Slide Counter */}
            <div className="flex items-center gap-4">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <span className="text-white/80 text-[15px] font-medium tracking-wide">
                <span className="text-white text-[22px] font-bold">
                  {String(current + 1).padStart(2, "0")}
                </span>
                <span className="mx-1">/</span>
                {String(slides.length).padStart(2, "0")}
              </span>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>

            {/* Text */}
            <div className="max-w-[500px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3
                    className="text-white text-[36px] md:text-[52px] font-bold leading-[1.1] mb-3 whitespace-pre-line"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {slides[current].title}
                  </h3>
                  <p className="text-white/80 text-[16px] mb-6">
                    {slides[current].subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
              <button className="bg-white text-dark px-8 py-3.5 rounded-full text-[14px] font-semibold tracking-wide hover:bg-gold hover:text-white transition-all duration-300 hover:scale-105 active:scale-95">
                Mua Ngay
              </button>
            </div>
          </div>

          {/* Indicators */}
          <div className="absolute bottom-8 right-8 md:right-12 flex gap-2 z-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 bg-white"
                    : "w-4 bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
