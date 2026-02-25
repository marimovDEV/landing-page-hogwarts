import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { BookOpen, PenTool, BarChart3, Trophy } from "lucide-react";

const steps = [
  {
    icon: PenTool,
    title: "Ro'yxatdan o'tish",
    description: "Hogwarts ekotizimida o'z profilingizni yarating",
    color: "#FCA311",
  },
  {
    icon: BookOpen,
    title: "Yo'nalishni tanlang",
    description: "Olimpiada, Kurslar yoki Test bankidan birini tanlang",
    color: "#3B82F6",
  },
  {
    icon: Trophy,
    title: "Natija va Sertifikat",
    description: "Bilimingizni isbotlang va rasmiy sertifikatga ega bo'ling",
    color: "#FCA311",
  },
];

export function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="how-it-works" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #0D1B2A 0%, #1a1f4f 100%)",
          }}
        />
      </div>

      <div ref={ref} className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              backgroundImage: "linear-gradient(135deg, #FCA311 0%, #FFD700 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Qanday Ishlaydi?
          </h2>
          <p className="text-[#F1F5F9]/70 text-lg">
            3 ta oddiy qadamda ekotizimga qo'shiling
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#D4AF37] via-[#7C3AED] to-[#D4AF37]" />

          {/* Steps */}
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center mb-12 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${isLeft ? "md:text-right md:pr-12" : "md:pl-12"
                    } ml-20 md:ml-0`}
                >
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="backdrop-blur-xl rounded-xl p-6 border"
                    style={{
                      background: "rgba(15, 23, 42, 0.5)",
                      borderColor: `${step.color}40`,
                      boxShadow: `0 8px 32px 0 ${step.color}20`,
                    }}
                  >
                    <h3
                      className="text-2xl font-bold mb-2"
                      style={{
                        color: step.color,
                      }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[#F1F5F9]/70">{step.description}</p>
                  </motion.div>
                </div>

                {/* Icon Circle */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-16 h-16 rounded-full flex items-center justify-center z-10"
                  style={{
                    background: `linear-gradient(135deg, ${step.color} 0%, ${step.color}dd 100%)`,
                    boxShadow: `0 0 30px ${step.color}80`,
                  }}
                >
                  <Icon className="text-white" size={28} />
                </motion.div>

                {/* Glowing Line Segment */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 origin-top"
                  style={{
                    background: `linear-gradient(to bottom, ${step.color}, transparent)`,
                    filter: `blur(2px)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}