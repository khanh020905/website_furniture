"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import Image from "next/image";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString());
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      animate(count, target, { duration: 2, ease: "easeOut" });
    }
  }, [isInView, count, target]);

  return (
    <span
      ref={ref}
      className="text-[40px] md:text-[52px] font-bold text-dark"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function StyleComfort() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-cream overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Text Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-gold text-[13px] tracking-[3px] uppercase font-semibold mb-4 block"
            >
              Về Chúng Tôi
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[32px] md:text-[42px] font-bold leading-[1.15] tracking-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              PHONG CÁCH
              <br />
              HÒA CÙNG
              <br />
              <span className="italic font-normal text-gray">Sự Thoải Mái</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-gray text-[15px] leading-[1.75] mb-10 max-w-[480px]"
            >
              Với hơn 30 năm kinh nghiệm trong ngành nội thất, đội ngũ của
              chúng tôi luôn tận tâm tìm kiếm và sáng tạo những sản phẩm kết
              hợp hoàn hảo giữa công năng và thẩm mỹ, từ phong cách hiện đại
              đến cổ điển vượt thời gian.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex gap-12 md:gap-16"
            >
              <div>
                <AnimatedCounter target={1200} suffix="+" />
                <p className="text-gray text-[13px] mt-1">
                  Sản phẩm đa dạng phù
                  <br />
                  hợp mọi phong cách
                </p>
              </div>
              <div>
                <AnimatedCounter target={98} suffix="%" />
                <p className="text-gray text-[13px] mt-1">
                  Khách hàng hài lòng với
                  <br />
                  sản phẩm và dịch vụ
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-[400px] md:h-[520px] rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=700&fit=crop"
                alt="Phòng khách nội thất cao cấp"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl max-w-[220px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C8A96E" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[13px] font-semibold">Thương Hiệu</p>
                  <p className="text-gray-light text-[11px]">Quốc Gia 2024</p>
                </div>
              </div>
              <p className="text-gray text-[11px] leading-relaxed">
                Được vinh danh là Thương hiệu Quốc gia Việt Nam
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
