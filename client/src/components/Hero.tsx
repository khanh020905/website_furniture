"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const priceTags = [
  { price: "5tr4", left: "11%", bottom: "27%", delay: 0.6 },
  { price: "9tr9", left: "40%", bottom: "18%", delay: 0.8 },
  { price: "3tr8", right: "25.5%", bottom: "24%", delay: 1.0 },
  { price: "1tr8", right: "5%", top: "32%", delay: 1.2 },
];

export default function Hero() {
  return (
    <section className="relative w-full h-[100vh] min-h-[600px] max-h-[960px] overflow-hidden bg-cream">
      {/* Full background furniture image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1920&h=1080&fit=crop&q=80"
          alt="Nội thất phòng khách hiện đại"
          fill
          className="object-cover object-bottom"
          priority
        />
        {/* Strong white overlay on top, fading to transparent at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/70 to-transparent" />
      </div>

      {/* Centered text content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-start pt-[22vh] text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[32px] sm:text-[42px] md:text-[54px] lg:text-[66px] font-medium leading-[1.1] tracking-[-0.01em] text-dark mb-8"
          style={{ fontFamily: "'Be Vietnam Pro', system-ui, sans-serif" }}
        >
          MODERN FURNITURE
          <br />
          FOR MODERN
          <br />
          LIVING
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <button className="bg-dark text-white px-10 py-4 rounded-full text-[15px] font-semibold tracking-wide hover:bg-dark-soft transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg">
            Mua Ngay
          </button>
        </motion.div>
      </div>

      {/* Floating price badges */}
      {priceTags.map((tag, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: tag.delay, type: "spring", stiffness: 200 }}
          className="absolute z-20 hidden md:flex"
          style={{
            left: tag.left,
            right: tag.right,
            top: tag.top,
            bottom: tag.bottom,
          }}
        >
          <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center">
            <span className="text-[13px] font-bold text-dark leading-tight text-center">{tag.price}</span>
          </div>
        </motion.div>
      ))}

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-dark/30 rounded-full flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-2.5 bg-dark/40 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
