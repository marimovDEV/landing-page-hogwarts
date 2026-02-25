import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Shield, Award, CheckCircle, Lock, Zap, Star } from "lucide-react";

const badges = [
  {
    icon: Shield,
    title: "100% Xavfsiz",
    description: "Ma'lumotlaringiz himoyalangan",
    color: "#D4AF37",
  },
  {
    icon: Award,
    title: "Sertifikatlangan",
    description: "Yuqori sifatli o'qituvchilar",
    color: "#7C3AED",
  },
  {
    icon: CheckCircle,
    title: "Tekshirilgan",
    description: "Har bir o'qituvchi tasdiqlangan",
    color: "#22c55e",
  },
  {
    icon: Lock,
    title: "Maxfiylik",
    description: "GDPR standartlariga mos",
    color: "#D4AF37",
  },
  {
    icon: Zap,
    title: "Tez ishlash",
    description: "99.9% uptime kafolati",
    color: "#7C3AED",
  },
  {
    icon: Star,
    title: "Yuqori sifat",
    description: "4.9/5 reyting",
    color: "#22c55e",
  },
];

export function TrustBadges() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section ref={ref} className="py-12 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, #0B0F2F 0%, #1a1f4f 50%, #0B0F2F 100%)",
          }}
        />
      </div>

      <div className="container mx-auto px-6">
        {/* Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((badge, index) => {
            const Icon = badge.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="relative group"
              >
                {/* Badge */}
                <div
                  className="relative rounded-xl p-4 backdrop-blur-xl border text-center"
                  style={{
                    background: "rgba(15, 23, 42, 0.5)",
                    borderColor: `${badge.color}40`,
                    boxShadow: `0 4px 20px 0 ${badge.color}20`,
                  }}
                >
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-2"
                    style={{
                      background: `linear-gradient(135deg, ${badge.color} 0%, ${badge.color}dd 100%)`,
                      boxShadow: `0 4px 15px ${badge.color}40`,
                    }}
                  >
                    <Icon className="text-white" size={24} />
                  </motion.div>

                  {/* Text */}
                  <h4
                    className="font-semibold mb-1 text-sm"
                    style={{ color: badge.color }}
                  >
                    {badge.title}
                  </h4>
                  <p className="text-xs text-[#F1F5F9]/60">
                    {badge.description}
                  </p>

                  {/* Hover Glow */}
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      border: `2px solid ${badge.color}`,
                      boxShadow: `0 0 20px ${badge.color}60`,
                    }}
                  />
                </div>

                {/* Background Glow */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.3 }}
                  className="absolute -inset-1 rounded-xl blur-lg -z-10"
                  style={{
                    background: `linear-gradient(135deg, ${badge.color} 0%, transparent 100%)`,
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