"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

const categories = ["Tất Cả", "Ghế Sofa", "Bàn", "Giường", "Tủ & Kệ"];

const allProducts = [
  {
    name: "Ghế Sofa Phòng Khách",
    price: "8.450.000",
    rating: 4.8,
    reviews: 300,
    category: "Ghế Sofa",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&h=500&fit=crop",
  },
  {
    name: "Bàn Ăn Gỗ Sồi",
    price: "7.200.000",
    rating: 4.6,
    reviews: 215,
    category: "Bàn",
    image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=500&h=500&fit=crop",
  },
  {
    name: "Giường Ngủ Bọc Nỉ",
    price: "15.900.000",
    rating: 4.9,
    reviews: 178,
    category: "Giường",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&h=500&fit=crop",
  },
  {
    name: "Ghế Văn Phòng Xoay",
    price: "3.890.000",
    rating: 4.7,
    reviews: 432,
    category: "Ghế Sofa",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500&h=500&fit=crop",
  },
  {
    name: "Kệ Sách Trang Trí",
    price: "4.590.000",
    rating: 4.5,
    reviews: 267,
    category: "Tủ & Kệ",
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500&h=500&fit=crop",
  },
  {
    name: "Bàn Trà Phòng Khách",
    price: "2.990.000",
    rating: 4.8,
    reviews: 198,
    category: "Bàn",
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=500&h=500&fit=crop",
  },
  {
    name: "Tủ Quần Áo 3 Cánh",
    price: "11.290.000",
    rating: 4.6,
    reviews: 145,
    category: "Tủ & Kệ",
    image: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=500&h=500&fit=crop",
  },
  {
    name: "Giường Tầng Trẻ Em",
    price: "9.750.000",
    rating: 4.7,
    reviews: 89,
    category: "Giường",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=500&h=500&fit=crop",
  },
];

export default function AllProducts() {
  const [active, setActive] = useState("Tất Cả");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    active === "Tất Cả"
      ? allProducts
      : allProducts.filter((p) => p.category === active);

  return (
    <section ref={ref} className="py-20 md:py-28 bg-cream-dark">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[32px] md:text-[42px] font-bold tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            TẤT CẢ SẢN PHẨM
          </motion.h2>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex gap-2 flex-wrap"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 ${
                  active === cat
                    ? "bg-dark text-white"
                    : "bg-white text-gray hover:bg-dark hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6"
          >
            {filtered.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.06 * i + 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative bg-white rounded-2xl overflow-hidden aspect-square mb-3">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button className="absolute bottom-3 right-3 w-9 h-9 bg-dark text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-110">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 5v14" />
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                </div>
                <h3 className="font-medium text-[14px] text-dark mb-1 group-hover:text-gold transition-colors truncate">
                  {product.name}
                </h3>
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <svg key={s} width="10" height="10" viewBox="0 0 24 24" fill={s <= Math.round(product.rating) ? "#1A1A1A" : "none"} stroke="#1A1A1A" strokeWidth="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-gray-light text-[11px]">{product.reviews} đánh giá</span>
                </div>
                <span className="font-semibold text-[14px]">{product.price}đ</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* See All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <button className="border border-dark text-dark px-8 py-3 rounded-full text-[14px] font-medium tracking-wide hover:bg-dark hover:text-white transition-all duration-300">
            Xem Tất Cả
          </button>
        </motion.div>
      </div>
    </section>
  );
}
