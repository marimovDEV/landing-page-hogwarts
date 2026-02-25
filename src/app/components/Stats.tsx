import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { TrendingUp, Users, BookOpen, Award, Target, Zap } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "15,000+",
    label: "O'quvchilar",
    description: "Ekotizimdagi jami faol foydalanuvchilar",
    color: "#FCA311",
    increase: "+1.2k / oy",
  },
  {
    icon: BookOpen,
    value: "120+",
    label: "Olimpiadalar",
    description: "Yillik o'tkaziladigan milliy musobaqalar",
    color: "#7C3AED",
    increase: "Haftalik yangilanish",
  },
  {
    icon: Award,
    value: "800+",
    label: "Mentorlar",
    description: "Sertifikatlangan professional ustozlar",
    color: "#FCA311",
    increase: "Ekspert tahlili",
  },
  {
    icon: Target,
    value: "98.5%",
    label: "Qoniqarlilik",
    description: "Foydalanuvchilar platformadan mamnun",
    color: "#7C3AED",
    increase: "Premium sifat",
  },
  {
    icon: TrendingUp,
    value: "1.2M+",
    label: "Topshirilgan Testlar",
    description: "Jami topshirilgan test soni",
    color: "#D4AF37",
    increase: "+100k / oy",
  },
  {
    icon: Zap,
    value: "24/7",
    label: "Qo'llab-quvvatlash",
    description: "Doim faol mijozlarga yordam",
    color: "#7C3AED",
    increase: "Non-stop",
  },
];

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="stats" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #0B0F2F 0%, #1a1f4f 100%)",
          }}
        />

        {/* Animated Grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(#D4AF37 1px, transparent 1px),
                            linear-gradient(90deg, #D4AF37 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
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
              backgroundImage: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Raqamlarda HOGWARTS
          </h2>
          <p className="text-[#F1F5F9]/70 text-lg">
            O'zbekistondagi eng yirik va ishonchli platforma
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                {/* Card */}
                <div
                  className="relative rounded-2xl p-8 backdrop-blur-xl border overflow-hidden"
                  style={{
                    background: "rgba(15, 23, 42, 0.5)",
                    borderColor: `${stat.color}40`,
                    boxShadow: `0 8px 32px 0 ${stat.color}20`,
                  }}
                >
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto"
                    style={{
                      background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}dd 100%)`,
                      boxShadow: `0 4px 20px ${stat.color}40`,
                    }}
                  >
                    <Icon className="text-white" size={32} />
                  </motion.div>

                  {/* Value with Counter Animation */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="text-center mb-4"
                  >
                    <div
                      className="text-4xl md:text-5xl font-bold mb-2"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}dd 100%)`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xl font-semibold text-[#F1F5F9] mb-2">
                      {stat.label}
                    </div>
                    <div className="text-sm text-[#F1F5F9]/60 mb-3">
                      {stat.description}
                    </div>

                    {/* Increase Badge */}
                    <div
                      className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: `${stat.color}20`,
                        color: stat.color,
                      }}
                    >
                      {stat.increase}
                    </div>
                  </motion.div>

                  {/* Glow Effect */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      border: `2px solid ${stat.color}`,
                      boxShadow: `0 0 30px ${stat.color}60`,
                    }}
                  />
                </div>

                {/* Background Glow */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.3 }}
                  className="absolute -inset-2 rounded-2xl blur-xl -z-10"
                  style={{
                    background: `linear-gradient(135deg, ${stat.color} 0%, transparent 100%)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-16"
        >
          <p className="text-[#F1F5F9]/70 mb-6 text-lg">
            Siz ham bu raqamlarning bir qismiga aylaning!
          </p>
          <motion.a
            href="https://www.hogwords.uz/auth/register"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 rounded-xl text-lg font-semibold relative overflow-hidden group inline-flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
              color: "#0B0F2F",
              boxShadow: "0 0 40px rgba(212, 175, 55, 0.4)",
            }}
          >
            <span className="relative z-10">Hoziroq Boshlash</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}