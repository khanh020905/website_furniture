"use client";

import Link from "next/link";

const quickLinks = [
  { name: "Cửa Hàng", href: "/cua-hang" },
  { name: "Sản Phẩm Mới", href: "/san-pham-moi" },
  { name: "Bộ Sưu Tập", href: "/bo-suu-tap" },
  { name: "Khuyến Mãi", href: "/khuyen-mai" },
];

const categoriesLinks = [
  { name: "Nội Thất Văn Phòng", href: "/noi-that-van-phong" },
  { name: "Nội Thất Gia Đình", href: "/noi-that-gia-dinh" },
  { name: "Nội Thất Trường Học", href: "/noi-that-truong-hoc" },
  { name: "Nội Thất Công Trình", href: "/noi-that-cong-trinh" },
];

const supportLinks = [
  { name: "Giới Thiệu", href: "/gioi-thieu" },
  { name: "Liên Hệ", href: "/lien-he" },
  { name: "Chính Sách Bảo Hành", href: "/bao-hanh" },
  { name: "Điều Khoản Sử Dụng", href: "/dieu-khoan" },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <h3
                className="text-[24px] md:text-[28px] font-bold mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Đăng Ký Nhận Ưu Đãi
              </h3>
              <p className="text-white/50 text-[14px]">
                Nhận thông tin sản phẩm mới và khuyến mãi hấp dẫn
              </p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Nhập địa chỉ email..."
                className="flex-1 md:w-[300px] bg-white/10 border border-white/15 rounded-full px-5 py-3 text-[14px] text-white placeholder:text-white/30 focus:outline-none focus:border-gold transition-colors"
              />
              <button className="bg-gold text-dark px-6 py-3 rounded-full text-[14px] font-semibold hover:bg-gold/90 transition-colors whitespace-nowrap">
                Đăng Ký
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <span
                className="text-[24px] font-bold tracking-wider"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                THE ONE
              </span>
            </Link>
            <p className="text-white/50 text-[13px] leading-relaxed mb-6 max-w-[280px]">
              Nội Thất The One — Nhà cung cấp và sản xuất nội thất hàng đầu Việt
              Nam từ năm 1995. Thương hiệu Quốc gia 2024.
            </p>
            <div className="flex gap-3">
              {["facebook", "youtube", "tiktok"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors duration-300"
                >
                  {social === "facebook" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  )}
                  {social === "youtube" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z" />
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#1A1A1A" />
                    </svg>
                  )}
                  {social === "tiktok" && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78 2.92 2.92 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.57 6.33 6.33 0 0 0 9.37 22a6.33 6.33 0 0 0 6.25-6.42V9.05a8.27 8.27 0 0 0 4.85 1.56V7.17a4.85 4.85 0 0 1-.88-.48z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[14px] font-semibold tracking-wide mb-5 uppercase">
              Liên Kết
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/50 text-[13px] hover:text-gold transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-[14px] font-semibold tracking-wide mb-5 uppercase">
              Danh Mục
            </h4>
            <ul className="flex flex-col gap-3">
              {categoriesLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/50 text-[13px] hover:text-gold transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[14px] font-semibold tracking-wide mb-5 uppercase">
              Hỗ Trợ
            </h4>
            <ul className="flex flex-col gap-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/50 text-[13px] hover:text-gold transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-2">
              <a href="tel:02435558888" className="text-white/50 text-[13px] hover:text-gold transition-colors">
                📞 024 3555 8888
              </a>
              <a href="mailto:furniture@noithattheone.vn" className="text-white/50 text-[13px] hover:text-gold transition-colors">
                ✉️ furniture@noithattheone.vn
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <p className="text-white/30 text-[12px]">
              © 2026 Nội Thất The One. All rights reserved.
            </p>
            <div className="flex gap-5">
              <Link href="/chinh-sach-bao-mat" className="text-white/30 text-[12px] hover:text-white/60 transition-colors">
                Chính Sách Bảo Mật
              </Link>
              <Link href="/dieu-khoan" className="text-white/30 text-[12px] hover:text-white/60 transition-colors">
                Điều Khoản Sử Dụng
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
