import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Sparkles, BookOpen, Trophy, Users } from "lucide-react";

const floatingElements = [
  { icon: Sparkles, x: "10%", y: "20%", delay: 0 },
  { icon: BookOpen, x: "80%", y: "30%", delay: 0.5 },
  { icon: Trophy, x: "15%", y: "70%", delay: 1 },
  { icon: Users, x: "85%", y: "65%", delay: 1.5 },
];

export function ParallaxSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const foregroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <section ref={ref} className="relative h-[600px] overflow-hidden">
      {/* Deep Background Layer (slowest) */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-20"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, #1a1f4f 0%, #0B0F2F 100%)",
          }}
        />
      </motion.div>

      {/* Floating Symbols (medium speed) */}
      <div className="absolute inset-0 -z-10">
        {floatingElements.map((element, index) => {
          const Icon = element.icon;
          return (
            <motion.div
              key={index}
              className="absolute"
              style={{
                left: element.x,
                top: element.y,
              }}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 10, -10, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                delay: element.delay,
              }}
            >
              <Icon className="text-[#D4AF37]" size={48} />
            </motion.div>
          );
        })}
      </div>

      {/* Foreground Content (fastest) */}
      <motion.div
        style={{ y: foregroundY, opacity }}
        className="relative z-10 h-full flex items-center justify-center"
      >
        <div className="text-center max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-4xl md:text-6xl font-bold mb-6"
              style={{
                backgroundImage: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 50%, #D4AF37 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                textShadow: "0 0 60px rgba(212, 175, 55, 0.3)",
              }}
            >
              Ta'limda Yangi Standart
            </h2>
            <p className="text-xl text-[#F1F5F9]/80 mb-8">
              Maktab fanlaridan zamonaviy texnologiyalargacha - 25,000+ o'quvchi, 
              500+ maktab, va respublika miqyosida real-time reyting
            </p>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(212, 175, 55, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 rounded-xl text-lg font-semibold"
              style={{
                background: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                color: "#0B0F2F",
              }}
            >
              Bepul Boshlash
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Gradient Overlays for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, #0B0F2F 100%)",
        }}
      />
    </section>
  );
}