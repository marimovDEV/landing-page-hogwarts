import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import {
  CheckCircle2,
  Clock,
  TrendingUp,
  Coins,
  Lock,
  Unlock,
  BarChart3,
  FileText,
} from "lucide-react";

const gifSections = [
  {
    title: "Test Topshirish Jarayoni",
    description:
      "Real vaqtda savollar, timer, ball hisobi va natija ko'rinishi",
    icon: CheckCircle2,
    color: "#D4AF37",
    features: [
      "Real olimpiada savollari",
      "Jonli timer",
      "Avtomatik ball hisoblash",
      "Confetti effekti",
    ],
  },
  {
    title: "Reyting O'zgarishi",
    description:
      "Har bir test natijasidan keyin reytingdagi o'rningiz yangilanadi",
    icon: TrendingUp,
    color: "#7C3AED",
    features: [
      "Real-time yangilanish",
      "Smooth rank animation",
      "Progress tracking",
      "Tarixiy ma'lumotlar",
    ],
  },
  {
    title: "Maktab Dashboard",
    description: "Maktab rahbarlari uchun to'liq statistika va tahlil",
    icon: BarChart3,
    color: "#D4AF37",
    features: [
      "O'quvchilar reytingi",
      "Viloyat bo'yicha taqqoslash",
      "PDF export",
      "Grafik tahlillar",
    ],
  },
  {
    title: "Coin Tizimi",
    description: "Premium testlarni ochish va mukofotlar olish",
    icon: Coins,
    color: "#7C3AED",
    features: [
      "Coin balance",
      "Premium unlock",
      "Animated transactions",
      "Mukofotlar",
    ],
  },
];

// Simulated GIF content components
function TestProcessDemo() {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setProgress(0);
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 5, 100));
    }, 100);
    return () => clearInterval(progressInterval);
  }, [step]);

  return (
    <div className="space-y-4 p-6 rounded-xl bg-[#0B0F2F]/50">
      {/* Question */}
      <div className="p-4 rounded-lg bg-white/5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[#D4AF37] font-semibold">Savol 1/20</span>
          <div className="flex items-center text-[#F1F5F9]/70">
            <Clock size={16} className="mr-1" />
            <span>2:45</span>
          </div>
        </div>
        <p className="text-[#F1F5F9] mb-4">
          2x² + 5x - 3 = 0 tenglamaning ildizlari yig'indisi?
        </p>

        {/* Options */}
        <div className="space-y-2">
          {["A) -2.5", "B) 2.5", "C) -5", "D) 5"].map((option, idx) => (
            <motion.button
              key={idx}
              className={`w-full text-left p-3 rounded-lg transition-all ${
                step >= 1 && idx === 0
                  ? "bg-green-500/20 border-green-500"
                  : "bg-white/5 hover:bg-white/10"
              }`}
              style={{
                border: step >= 1 && idx === 0 ? "2px solid #22c55e" : "1px solid transparent",
              }}
            >
              {option}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      {step >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <div className="flex justify-between text-sm">
            <span className="text-[#F1F5F9]/70">Ball hisoblanmoqda...</span>
            <span className="text-[#D4AF37]">{progress}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}

      {/* Result */}
      {step >= 3 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center p-6 rounded-xl bg-gradient-to-r from-[#D4AF37]/20 to-[#7C3AED]/20"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 1 }}
          >
            <CheckCircle2 size={48} className="text-green-500 mx-auto mb-3" />
          </motion.div>
          <div className="text-3xl font-bold text-[#D4AF37] mb-1">+75 ball</div>
          <div className="text-[#F1F5F9]/70">To'g'ri javoblar: 18/20</div>
        </motion.div>
      )}
    </div>
  );
}

function RankChangeDemo() {
  const [rank, setRank] = useState(120);

  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setRank((prev) => Math.max(prev - 1, 95));
      }, 100);
      return () => clearInterval(interval);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-4 p-6 rounded-xl bg-[#0B0F2F]/50">
      <div className="text-center">
        <div className="text-[#F1F5F9]/70 mb-2">Sizning o'rningiz</div>
        <motion.div
          key={rank}
          initial={{ scale: 1.2, color: "#D4AF37" }}
          animate={{ scale: 1, color: "#F1F5F9" }}
          className="text-6xl font-bold mb-4"
        >
          {rank}
        </motion.div>
        <div className="text-[#D4AF37] flex items-center justify-center">
          <TrendingUp className="mr-2" />
          <span>25 o'rin yuqoriga!</span>
        </div>
      </div>

      <div className="pt-6 border-t border-white/10">
        <div className="space-y-3">
          {[
            { name: "Aliyev Aziz", rank: 94, change: "+12" },
            { name: "Siz", rank: rank, change: "+25", highlight: true },
            { name: "Karimova M.", rank: 96, change: "-3" },
          ].map((student, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between p-3 rounded-lg ${
                student.highlight ? "bg-[#D4AF37]/20 border border-[#D4AF37]" : "bg-white/5"
              }`}
            >
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center mr-3 text-sm font-semibold">
                  {student.name[0]}
                </div>
                <span className="text-[#F1F5F9]">{student.name}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-[#D4AF37] font-bold">#{student.rank}</span>
                <span className="text-green-500 text-sm">{student.change}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SchoolDashboardDemo() {
  return (
    <div className="space-y-4 p-6 rounded-xl bg-[#0B0F2F]/50">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {[
          { label: "O'quvchilar", value: "245", color: "#D4AF37" },
          { label: "O'rtacha ball", value: "1380", color: "#7C3AED" },
          { label: "Viloyat", value: "3-o'rin", color: "#22c55e" },
        ].map((stat, idx) => (
          <div key={idx} className="text-center p-3 rounded-lg bg-white/5">
            <div className="text-2xl font-bold mb-1" style={{ color: stat.color }}>
              {stat.value}
            </div>
            <div className="text-xs text-[#F1F5F9]/60">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="h-32 rounded-lg bg-white/5 flex items-end justify-around p-4">
        {[60, 80, 75, 90, 85, 95, 88].map((height, idx) => (
          <motion.div
            key={idx}
            initial={{ height: 0 }}
            animate={{ height: `${height}%` }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="w-8 bg-gradient-to-t from-[#D4AF37] to-[#7C3AED] rounded-t"
          />
        ))}
      </div>

      {/* Export Button */}
      <button
        className="w-full py-3 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1] text-[#0B0F2F] font-semibold flex items-center justify-center"
      >
        <FileText size={20} className="mr-2" />
        PDF Yuklab Olish
      </button>
    </div>
  );
}

function CoinSystemDemo() {
  const [balance, setBalance] = useState(150);
  const [isUnlocking, setIsUnlocking] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsUnlocking(true);
      setTimeout(() => {
        setBalance(100);
      }, 1000);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-4 p-6 rounded-xl bg-[#0B0F2F]/50">
      {/* Balance */}
      <div className="text-center p-4 rounded-xl bg-gradient-to-r from-[#D4AF37]/20 to-[#F4E5A1]/20">
        <div className="flex items-center justify-center mb-2">
          <Coins className="text-[#D4AF37] mr-2" />
          <span className="text-[#F1F5F9]/70">Coin Balance</span>
        </div>
        <motion.div
          key={balance}
          initial={{ scale: 1.3 }}
          animate={{ scale: 1 }}
          className="text-4xl font-bold text-[#D4AF37]"
        >
          {balance}
        </motion.div>
      </div>

      {/* Premium Test */}
      <div className="p-4 rounded-lg bg-white/5 border border-[#7C3AED]/30">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[#F1F5F9] font-semibold mb-1">
              Premium Olimpiada
            </div>
            <div className="text-sm text-[#F1F5F9]/60">
              Respublika darajasi
            </div>
          </div>
          {isUnlocking ? (
            <Unlock className="text-green-500" size={24} />
          ) : (
            <Lock className="text-[#7C3AED]" size={24} />
          )}
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          className={`w-full py-3 rounded-lg font-semibold transition-all ${
            isUnlocking
              ? "bg-green-500/20 text-green-500"
              : "bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white"
          }`}
          disabled={isUnlocking}
        >
          {isUnlocking ? (
            "Ochilmoqda..."
          ) : (
            <>
              <Coins size={16} className="inline mr-2" />
              50 Coin
            </>
          )}
        </motion.button>
      </div>

      {isUnlocking && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-green-500"
        >
          ✓ Test muvaffaqiyatli ochildi!
        </motion.div>
      )}
    </div>
  );
}

export function GifSections() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const demoComponents = [
    TestProcessDemo,
    RankChangeDemo,
    SchoolDashboardDemo,
    CoinSystemDemo,
  ];

  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #0B0F2F 0%, #1a1f4f 100%)",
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
            Platforma Imkoniyatlari
          </h2>
          <p className="text-[#F1F5F9]/70 text-lg">
            Professional darajadagi funksiyalar
          </p>
        </motion.div>

        {/* Grid */}
        <div className="space-y-16">
          {gifSections.map((section, index) => {
            const Icon = section.icon;
            const DemoComponent = demoComponents[index];
            const isReverse = index % 2 === 1;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`grid md:grid-cols-2 gap-8 items-center ${
                  isReverse ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={isReverse ? "md:order-2" : ""}>
                  <div className="flex items-center mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                      style={{
                        background: `linear-gradient(135deg, ${section.color} 0%, ${section.color}dd 100%)`,
                        boxShadow: `0 4px 20px ${section.color}40`,
                      }}
                    >
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3
                      className="text-2xl md:text-3xl font-bold"
                      style={{ color: section.color }}
                    >
                      {section.title}
                    </h3>
                  </div>

                  <p className="text-[#F1F5F9]/70 text-lg mb-6">
                    {section.description}
                  </p>

                  <ul className="space-y-3">
                    {section.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle2
                          size={20}
                          className="text-[#D4AF37] mr-3 flex-shrink-0"
                        />
                        <span className="text-[#F1F5F9]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Demo */}
                <div className={isReverse ? "md:order-1" : ""}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative rounded-2xl overflow-hidden border"
                    style={{
                      borderColor: `${section.color}40`,
                      boxShadow: `0 0 40px ${section.color}20`,
                    }}
                  >
                    <DemoComponent />

                    {/* Glow Effect */}
                    <div
                      className="absolute -inset-1 rounded-2xl opacity-30 blur-xl -z-10"
                      style={{
                        background: `linear-gradient(135deg, ${section.color} 0%, transparent 100%)`,
                      }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}