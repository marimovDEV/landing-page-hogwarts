import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Check, Sparkles, Crown, Zap, TrendingUp } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "299,000",
    period: "yiliga",
    icon: Sparkles,
    color: "#7C3AED",
    features: [
      "5 ta kurs joylash",
      "Asosiy statistika",
      "Standart sertifikat",
      "Email support",
      "Platformada profil",
      "To'lov integratsiyasi",
    ],
    notIncluded: ["Premium badge", "Marketing yordami", "Priority support"],
    popular: false,
    commission: "15%",
  },
  {
    name: "Professional",
    price: "599,000",
    period: "yiliga",
    icon: Crown,
    color: "#D4AF37",
    features: [
      "20 ta kurs joylash",
      "Detalni analytics",
      "Premium sertifikat",
      "Verified badge",
      "Marketing yordami",
      "Priority support",
      "Video hosting",
      "Live sessions",
      "Student management",
    ],
    notIncluded: [],
    popular: true,
    commission: "10%",
  },
  {
    name: "Enterprise",
    price: "1,200,000",
    period: "yiliga",
    icon: Zap,
    color: "#7C3AED",
    features: [
      "Cheksiz kurslar",
      "Full analytics dashboard",
      "Custom branding",
      "Dedicated support 24/7",
      "Marketing campaign",
      "Featured placement",
      "API access",
      "White-label option",
      "Team management",
    ],
    notIncluded: [],
    popular: false,
    commission: "5%",
  },
];

export function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);

  return (
    <section id="pricing" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #1a1f4f 0%, #0B0F2F 100%)",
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
            O'qituvchilar uchun Narxlar
          </h2>
          <p className="text-[#F1F5F9]/70 text-lg max-w-2xl mx-auto">
            Kurslaringizni joylab daromad qiling. O'quvchilar uchun bepul!
          </p>

          {/* Info Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 max-w-3xl mx-auto p-6 rounded-2xl backdrop-blur-xl border border-[#D4AF37]/30"
            style={{
              background: "rgba(212, 175, 55, 0.1)",
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                }}
              >
                <TrendingUp className="text-[#0B0F2F]" size={24} />
              </div>
              <div className="text-left">
                <h4 className="text-[#D4AF37] font-bold text-lg mb-2">
                  🎓 O'quvchilar uchun 100% BEPUL!
                </h4>
                <p className="text-[#F1F5F9]/80 text-sm">
                  Platformamizda barcha o'quvchilar bepul ro'yxatdan o'tadilar,
                  bepul kurslarni to'liq tugatib, rasmiy sertifikat oladilar.
                  O'qituvchilar esa minimal yillik to'lov evaziga o'z kurslarini
                  joylashlari va sotishlari mumkin. Har bir sotuvdan komissiya olinadi.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const isHovered = hoveredPlan === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredPlan(index)}
                onMouseLeave={() => setHoveredPlan(null)}
                className="relative"
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
                  >
                    <div
                      className="px-4 py-1 rounded-full text-sm font-semibold"
                      style={{
                        background:
                          "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                        color: "#0B0F2F",
                      }}
                    >
                      Mashhur
                    </div>
                  </motion.div>
                )}

                {/* Card */}
                <motion.div
                  animate={{
                    scale: isHovered ? 1.05 : 1,
                    y: isHovered ? -10 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`relative rounded-2xl p-8 backdrop-blur-xl border h-full ${plan.popular ? "border-[#D4AF37]" : ""
                    }`}
                  style={{
                    background: plan.popular
                      ? "rgba(212, 175, 55, 0.1)"
                      : "rgba(15, 23, 42, 0.5)",
                    borderColor: plan.popular
                      ? "#D4AF37"
                      : "rgba(212, 175, 55, 0.2)",
                    boxShadow: plan.popular
                      ? "0 0 60px rgba(212, 175, 55, 0.2)"
                      : "0 8px 32px 0 rgba(212, 175, 55, 0.1)",
                  }}
                >
                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <motion.div
                      animate={{
                        rotate: isHovered ? 360 : 0,
                      }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 rounded-xl flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${plan.color} 0%, ${plan.color}dd 100%)`,
                        boxShadow: `0 4px 20px ${plan.color}40`,
                      }}
                    >
                      <Icon className="text-white" size={32} />
                    </motion.div>
                  </div>

                  {/* Plan Name */}
                  <h3
                    className="text-2xl font-bold text-center mb-2"
                    style={{ color: plan.color }}
                  >
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="flex items-end justify-center mb-1">
                      <span
                        className="text-5xl font-bold"
                        style={{
                          backgroundImage: `linear-gradient(135deg, ${plan.color} 0%, ${plan.color}dd 100%)`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                      >
                        {plan.price === "0" ? "Bepul" : plan.price}
                      </span>
                      {plan.price !== "0" && (
                        <span className="text-[#F1F5F9]/60 ml-2 mb-2">so'm</span>
                      )}
                    </div>
                    {plan.price !== "0" && (
                      <div className="text-[#F1F5F9]/50 text-sm">
                        {plan.period}
                      </div>
                    )}

                    {/* Commission Badge */}
                    <div className="mt-3">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xl border"
                        style={{
                          background: "rgba(124, 58, 237, 0.2)",
                          borderColor: "#7C3AED",
                          color: "#7C3AED",
                        }}
                      >
                        + {plan.commission} komissiya har bir sotuvdan
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={
                          isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }
                        }
                        transition={{ delay: 0.5 + idx * 0.05 }}
                        className="flex items-start"
                      >
                        <Check
                          size={20}
                          className="text-green-500 mr-3 flex-shrink-0 mt-0.5"
                        />
                        <span className="text-[#F1F5F9]">{feature}</span>
                      </motion.li>
                    ))}
                    {plan.notIncluded.map((feature, idx) => (
                      <li
                        key={`not-${idx}`}
                        className="flex items-start opacity-40"
                      >
                        <span className="text-[#F1F5F9]/50 mr-3">✕</span>
                        <span className="text-[#F1F5F9]/50 line-through">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <motion.a
                    href="https://www.hogwords.uz/auth/register"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3 rounded-xl font-semibold relative overflow-hidden flex items-center justify-center"
                    style={{
                      background: plan.popular
                        ? `linear-gradient(135deg, ${plan.color} 0%, ${plan.color}dd 100%)`
                        : "rgba(212, 175, 55, 0.2)",
                      border: `2px solid ${plan.color}`,
                      color: plan.popular ? "#0B0F2F" : plan.color,
                    }}
                  >
                    {plan.price === "0" ? "Boshlash" : "Sotib Olish"}

                    {/* Shine Effect on Hover */}
                    {isHovered && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                    )}
                  </motion.a>
                </motion.div>

                {/* Background Glow */}
                <motion.div
                  animate={{
                    opacity: isHovered ? 0.4 : 0.2,
                  }}
                  className="absolute -inset-4 rounded-2xl blur-2xl -z-10"
                  style={{
                    background: `linear-gradient(135deg, ${plan.color} 0%, transparent 100%)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-12 text-[#F1F5F9]/60"
        >
          Barcha narxlar so'mda. To'lovni naqd, karta yoki online amalga oshirishingiz
          mumkin.
        </motion.p>
      </div>
    </section>
  );
}