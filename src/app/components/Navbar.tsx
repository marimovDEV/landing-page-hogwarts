import { motion, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(15, 15, 26, 0)", "rgba(15, 15, 26, 0.9)"]
  );

  const backdropBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(12px)"]);

  const navItems = [
    { label: "Asosiy", href: "#hero" },
    { label: "Yo'nalishlar", href: "#directions" },
    { label: "Fanlar", href: "#houses" },
    { label: "Statistika", href: "#stats" },
    { label: "Kurslar", href: "#free-courses" },
  ];

  return (
    <>
      <motion.nav
        style={{
          backgroundColor,
          backdropFilter: backdropBlur,
          WebkitBackdropFilter: backdropBlur,
        }}
        className="fixed top-0 left-0 right-0 z-40 border-b border-[#FFD700]/10"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <span
                className="text-2xl font-bold"
                style={{
                  backgroundImage: "linear-gradient(135deg, #FFD700 0%, #F4E5A1 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  textShadow: "0 0 20px rgba(255, 215, 0, 0.3)",
                }}
              >
                HOGWARTS
              </span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative text-[#F1F5F9] hover:text-[#FFD700] transition-colors group"
                >
                  {item.label}
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-[#FFD700]"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}

              {/* CTA Button */}
              <motion.a
                href="https://www.hogwords.uz/auth/register"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 rounded-lg relative overflow-hidden group flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #FFD700 0%, #F4E5A1 100%)",
                  boxShadow: "0 0 20px rgba(212, 175, 55, 0.3)",
                }}
              >
                <span className="relative z-10 text-[#0F0F1A] font-bold">
                  Kirish
                </span>
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </motion.a>
            </div>

            <button
              className="md:hidden text-[#FFD700] p-2 hover:bg-white/5 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isMenuOpen ? 0 : "100%" }}
        transition={{ type: "spring", damping: 20 }}
        className="fixed top-0 right-0 bottom-0 w-64 z-50 md:hidden"
        style={{
          background: "linear-gradient(135deg, #0F0F1A 0%, #4B0082 100%)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="p-6">
          <button
            className="absolute top-6 right-6 text-[#FFD700] p-2 hover:bg-white/5 rounded-full transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            <X size={24} />
          </button>

          <div className="mt-16 space-y-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-[#F1F5F9] hover:text-[#FFD700] transition-colors text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://www.hogwords.uz/auth/register"
              className="w-full px-6 py-4 rounded-xl mt-8 flex items-center justify-center font-bold text-lg"
              style={{
                background: "linear-gradient(135deg, #FFD700 0%, #F4E5A1 100%)",
                boxShadow: "0 0 30px rgba(255, 215, 0, 0.3)",
              }}
            >
              <span className="text-[#0F0F1A]">Ro'yxatdan O'tish</span>
            </a>
          </div>
        </div>
      </motion.div>
    </>
  );
}