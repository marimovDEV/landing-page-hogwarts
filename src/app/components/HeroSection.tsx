import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { LiveLeaderboard } from "./LiveLeaderboard";

export function HeroSection() {
  const [letterIndex, setLetterIndex] = useState(0);
  const headline = "Kelajak Chempionlari Shu Yerda Tug'iladi";
  const words = headline.split(" ");

  useEffect(() => {
    if (letterIndex < headline.length) {
      const timer = setTimeout(() => {
        setLetterIndex(letterIndex + 1);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [letterIndex, headline.length]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Night Sky Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #0F0F1A 0%, #1a1f4f 50%, #0F0F1A 100%)",
          }}
        />

        {/* Floating Particles */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FFD700] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}

        {/* Castle Silhouette Layer */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-48 opacity-20"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background: "linear-gradient(to top, #1a1f4f 0%, transparent 100%)",
          }}
        />

        {/* Fog Layer */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-64"
          animate={{
            x: [-100, 100],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            background: "radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-center md:text-left">
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 inline-block"
          >
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="text-[#FFD700]" size={32} />
              <span
                className="text-4xl md:text-5xl font-bold"
                style={{
                  backgroundImage: "linear-gradient(135deg, #FFD700 0%, #F4E5A1 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  textShadow: "0 0 40px rgba(212, 175, 55, 0.3)",
                }}
              >
                HOGWARTS
              </span>
            </div>
          </motion.div>

          {/* Headline with Letter-by-Letter Animation */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              {words.map((word, wordIndex) => (
                <span key={wordIndex} className="inline-block mr-3 md:mr-4">
                  {word.split("").map((letter, letterIdx) => {
                    const globalIndex = words
                      .slice(0, wordIndex)
                      .join(" ").length + (wordIndex > 0 ? 1 : 0) + letterIdx;

                    return (
                      <motion.span
                        key={letterIdx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{
                          opacity: globalIndex < letterIndex ? 1 : 0,
                          y: globalIndex < letterIndex ? 0 : 20,
                        }}
                        className="inline-block"
                        style={{
                          backgroundImage:
                            globalIndex < letterIndex
                              ? "linear-gradient(135deg, #FFD700 0%, #F4E5A1 100%)"
                              : "none",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor:
                            globalIndex < letterIndex ? "transparent" : "#F1F5F9",
                          backgroundClip: "text",
                          color: globalIndex < letterIndex ? "transparent" : "#F1F5F9",
                        }}
                      >
                        {letter}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h1>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
            className="text-lg md:text-xl text-[#F1F5F9]/80 mb-8"
          >
            Bilimyurtimizda bilimingni sinovdan o'tkaz, mentorlar bilan o's
            va raqamli bozorda o'z o'rningni top. Milliy Olimpiada va
            Professional Ta’lim Platformasi.
          </motion.p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center md:justify-start w-full sm:w-auto">
            <motion.a
              href="https://www.hogwords.uz/auth/register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-5 rounded-3xl text-lg font-bold relative overflow-hidden group inline-flex items-center justify-center transform-gpu shadow-xl"
              style={{
                background: "linear-gradient(135deg, #FFD700 0%, #F4E5A1 100%)",
                boxShadow: "0 10px 30px rgba(255, 215, 0, 0.3)",
              }}
            >
              <span className="relative z-10 text-[#0F0F1A]">
                🏆 Olimpiadada Qatnashish
              </span>
            </motion.a>

            <motion.a
              href="https://www.hogwords.uz/auth/register"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.7 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-5 rounded-3xl text-lg font-bold relative overflow-hidden group inline-flex items-center justify-center border-2 border-[#4B0082] transform-gpu"
              style={{
                background: "rgba(75, 0, 130, 0.2)",
                color: "#FFD700",
                boxShadow: "0 10px 30px rgba(75, 0, 130, 0.2)",
              }}
            >
              <span className="relative z-10">
                📚 Kurslarni ko'rish
              </span>
            </motion.a>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3 }}
            className="mt-12 grid grid-cols-3 gap-6"
          >
            {[
              { label: "O'quvchilar", value: "25,000+" },
              { label: "O'qituvchilar", value: "150+" },
              { label: "Maktablar", value: "500+" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div
                  className="text-2xl md:text-3xl font-bold mb-1"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #FFD700 0%, #F4E5A1 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-[#F1F5F9]/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Content - Will be LiveLeaderboard */}
        <div className="hidden md:block">
          <LiveLeaderboard />
        </div>
      </div>
    </section>
  );
}