"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const products = [
  {
    name: "Ghế Sofa Da Bò Ý",
    price: "12.990.000",
    rating: 4.8,
    reviews: 245,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=500&fit=crop",
  },
  {
    name: "Bàn Trà Gỗ Óc Chó",
    price: "6.490.000",
    rating: 4.9,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=500&h=500&fit=crop",
  },
  {
    name: "Bàn Làm Việc Thông Minh",
    price: "8.790.000",
    rating: 4.7,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500&h=500&fit=crop",
  },
  {
    name: "Ghế Công Thái Học",
    price: "5.290.000",
    rating: 4.8,
    reviews: 420,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&h=500&fit=crop",
  },
  {
    name: "Tủ Sách Gỗ Tự Nhiên",
    price: "9.990.000",
    rating: 4.6,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500&h=500&fit=crop",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill={star <= Math.round(rating) ? "#1A1A1A" : "none"}
          stroke="#1A1A1A"
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function NewArrivals() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -340 : 340,
        behavior: "smooth",
      });
    }
  };

  return (
    <section ref={ref} className="py-20 md:py-28 bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[32px] md:text-[42px] font-bold tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            SẢN PHẨM MỚI
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-gray text-[15px] max-w-[500px] mx-auto leading-relaxed"
          >
            Chúng tôi chọn lọc những chất liệu tốt nhất, kết hợp cùng nghệ
            nhân lành nghề để tạo nên sản phẩm vượt thời gian.
          </motion.p>
        </div>

        {/* Product Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {products.map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i + 0.2 }}
                className="flex-shrink-0 w-[280px] md:w-[310px] snap-start group cursor-pointer"
              >
                {/* Product Image */}
                <div className="relative bg-cream-dark rounded-2xl overflow-hidden aspect-square mb-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button className="absolute bottom-3 right-3 w-10 h-10 bg-dark text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-110">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 5v14" />
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                </div>

                {/* Product Info */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-medium text-[15px] text-dark mb-1 group-hover:text-gold transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <StarRating rating={product.rating} />
                      <span className="text-gray-light text-[12px]">
                        {product.rating} ({product.reviews} đánh giá)
                      </span>
                    </div>
                  </div>
                  <span className="font-semibold text-[15px] whitespace-nowrap">
                    {product.price}đ
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-3 mt-8">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-dark hover:text-white hover:border-dark transition-all duration-300"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-dark hover:text-white hover:border-dark transition-all duration-300"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
