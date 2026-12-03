"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const UserIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CartIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);

const navLinkBase =
  "rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all duration-200 md:px-4 md:text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60";
const navLinkIdle =
  "text-gray-800 hover:-translate-y-[1px] hover:bg-gradient-to-b hover:from-white/90 hover:to-cyan-100/70 hover:text-cyan-700 hover:shadow-[inset_0_2px_3px_rgba(255,255,255,0.95),0_8px_16px_-6px_rgba(6,182,212,0.35)]";
const navLinkActive =
  "bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-[0_8px_18px_-6px_rgba(6,182,212,0.55)]";

// ปุ่มไอคอนทรงกลมแบบกระจก
const iconBtnClass =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/90 bg-gradient-to-b from-white/80 to-white/40 text-gray-800 shadow-[inset_0_2px_3px_rgba(255,255,255,0.95),0_8px_16px_-6px_rgba(15,23,42,0.18)] backdrop-blur-md transition-all duration-200 hover:-translate-y-[1px] hover:border-cyan-400 hover:from-cyan-50 hover:to-cyan-100/70 hover:text-cyan-700 hover:shadow-[0_12px_22px_-6px_rgba(6,182,212,0.4)] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60";

const navItems = [
  { label: "หน้าหลัก", href: "/Website-Desing-Shirt/home" },
  { label: "สินค้า", href: "/Website-Desing-Shirt/shop" },
  { label: "ติดต่อเรา", href: "/Website-Desing-Shirt/contact" },
  { label: "ออกแบบสินค้า", href: "/Website-Desing-Shirt/design" },
];

const Header = () => {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    // ปรับระยะห่าง mb ด่านล่าง mt ข้างบน gap คือระยะห่างระหว่างเมนู
    <header className="relative z-30 mx-auto mb-[30px] mt-10 flex h-[68px] w-full max-w-[1200px] items-center rounded-3xl border border-white/80 bg-white/75 px-4 shadow-[0_20px_44px_-14px_rgba(15,23,42,0.25),0_8px_18px_-8px_rgba(15,23,42,0.12)] backdrop-blur-lg md:px-8">
      <nav
        aria-label="เมนูหลัก"
        className="flex flex-1 items-center justify-center gap-1 md:gap-5"
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`${navLinkBase} ${
              isActive(item.href) ? navLinkActive : navLinkIdle
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-6">
        <Link
          href="/Website-Desing-Shirt/account"
          aria-label="บัญชีของฉัน"
          className={iconBtnClass}
        >
          <UserIcon />
        </Link>
        <Link
          href="/Website-Desing-Shirt/cart"
          aria-label="ตะกร้าสินค้า"
          className={iconBtnClass}
        >
          <CartIcon />
        </Link>
      </div>
    </header>
  );
};

export default Header;