"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

export default function CompanyHistory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-cream-dark">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <span className="text-gold text-2xl">✦</span>
            <h2
              className="text-[32px] md:text-[42px] font-semibold tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Quá Trình Hình Thành & Phát Triển
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-dark/70 text-[16px] leading-[1.9] max-w-[800px] mx-auto"
          >
            Nội thất The One thành lập ngày 1/11/1995, tiền thân là Công ty Cổ
            phần Nội thất Hoà Phát. Với lịch sử 30 năm hình thành và phát triển,
            Nội thất The One đã và đang khẳng định vị thế là nhà cung cấp, sản
            xuất và thi công nội thất văn phòng The One uy tín hàng đầu Việt Nam.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-dark/60 text-[15px] leading-[1.9] max-w-[800px] mx-auto mt-4"
          >
            Bên cạnh đó, thương hiệu còn mở rộng mạnh mẽ sang các lĩnh vực
            thiết kế thi công nội thất văn phòng, thiết kế thi công nội thất
            trường học The One, thiết kế thi công nội thất khách sạn. The One
            mang đến giải pháp tổng thể từ thiết kế đến hoàn thiện cho đa dạng
            công trình trên toàn quốc.
          </motion.p>
        </div>

        {/* Image + Video Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-2xl overflow-hidden"
          >
            <img
              src="/left-banner.jpg"
              alt="The One - Bừng sáng không gian"
              className="w-full h-full object-cover block"
            />
          </motion.div>

          {/* Right - Video */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-2xl overflow-hidden bg-dark"
          >
            <iframe
              src="https://www.youtube.com/embed/lTrs5r41B7Y"
              title="Giới thiệu Nội Thất The One"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full block min-h-[300px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
