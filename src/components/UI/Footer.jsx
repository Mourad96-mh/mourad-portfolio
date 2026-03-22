// src/components/Footer.jsx
import { motion } from "framer-motion";
import cls from "./Footer.module.css";
import { LogoMH } from "./Logo";

/* ---------- SVG ICONS ---------- */
// const Logo = () => (
//   <svg
//     width="32"
//     height="32"
//     viewBox="0 0 32 32"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//   >
//     <rect width="32" height="32" rx="10" fill="url(#logo)" />
//     <path
//       d="M12 22h8M16 10v12"
//       stroke="#fff"
//       strokeWidth="2"
//       strokeLinecap="round"
//     />
//     <defs>
//       <linearGradient
//         id="logo"
//         x1="0"
//         y1="0"
//         x2="32"
//         y2="32"
//         gradientUnits="userSpaceOnUse"
//       >
//         <stop stopColor="#6366F1" />
//         <stop offset="1" stopColor="#4F46E5" />
//       </linearGradient>
//     </defs>
//   </svg>
// );

const Twitter = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98-3.56-.18-6.73-1.89-8.84-4.48-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.22-1.95-.55v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 01-1.94.07 4.28 4.28 0 004 2.98 8.52 8.52 0 01-5.33 1.84c-.35 0-.69-.02-1.03-.06C2.4 20.8 4.68 21.5 7.13 21.5c8.54 0 13.22-7.07 13.22-13.22 0-.2 0-.4-.02-.6.91-.66 1.7-1.48 2.32-2.4z" />
  </svg>
);
const GitHub = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.1.39-1.99 1.03-2.69a3.6 3.6 0 01.1-2.64s.84-.27 2.75 1.02a9.58 9.58 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.4.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.72c0 .27.18.58.69.48A10 10 0 0022 12 10 10 0 0012 2z" />
  </svg>
);
const LinkedIn = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.45 2H3.55A1.55 1.55 0 002 3.55v16.9A1.55 1.55 0 003.55 22h16.9a1.55 1.55 0 001.55-1.55V3.55A1.55 1.55 0 0020.45 2zM8.25 18.5H5.5V9.75h2.75V18.5zM6.87 8.5a1.37 1.37 0 110-2.74 1.37 1.37 0 010 2.74zM18.5 18.5h-2.75v-4.2c0-1 0-2.3-1.4-2.3-1.4 0-1.6 1.1-1.6 2.2v4.3H10.1V9.75h2.6v1.1h.05a2.8 2.8 0 012.5-1.4c2.7 0 3.2 1.8 3.2 4.1v4.95z" />
  </svg>
);

/* ---------- COMPONENT ---------- */
export default function Footer() {
  return (
    <footer className={cls.footer}>
      <div className={cls.container}>
        <motion.div
          className={cls.top}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className={cls.brand}>
            <div className="logo--container">
              <LogoMH variant="icon" className="w-full h-full" />
            </div>
            <span>Mourad M'HANi</span>
          </div>

          <nav aria-label="Footer links" className={cls.links}>
            <a href="/features">Features</a>
            <a href="/pricing">Pricing</a>
            <a href="/docs">Docs</a>
            <a href="/contact">Contact</a>
          </nav>

          <div className={cls.social}>
            <a href="https://twitter.com" aria-label="Twitter">
              <Twitter />
            </a>
            <a href="https://github.com" aria-label="GitHub">
              <GitHub />
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn">
              <LinkedIn />
            </a>
          </div>
        </motion.div>

        <div className={cls.divider} />

        <div className={cls.bottom}>
          <p>
            © {new Date().getFullYear()} Mourad M'HANI. All rights reserved.
          </p>
          <div>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
