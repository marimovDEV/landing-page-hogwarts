import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const scoreGrowthData = [
  { month: "Yan", score: 1200 },
  { month: "Fev", score: 1280 },
  { month: "Mar", score: 1320 },
  { month: "Apr", score: 1380 },
  { month: "May", score: 1420 },
  { month: "Iyun", score: 1480 },
];

const subjectRadarData = [
  { subject: "Matematika", value: 85 },
  { subject: "Fizika", value: 78 },
  { subject: "Ona tili", value: 92 },
  { subject: "Ingliz tili", value: 88 },
  { subject: "Kimyo", value: 75 },
  { subject: "Biologiya", value: 80 },
];

const weeklyActivityData = [
  { day: "Du", tests: 3 },
  { day: "Se", tests: 5 },
  { day: "Cho", tests: 2 },
  { day: "Pa", tests: 4 },
  { day: "Ju", tests: 6 },
  { day: "Sha", tests: 4 },
  { day: "Ya", tests: 3 },
];

export function Analytics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeChart, setActiveChart] = useState(0);

  const charts = [
    {
      title: "Score O'sishi",
      description: "Oxirgi 6 oylik natijalar dinamikasi",
    },
    {
      title: "Fanlar bo'yicha Radar",
      description: "Har bir fandagi ko'rsatkichlar",
    },
    {
      title: "Haftalik Faollik",
      description: "Topshirilgan testlar soni",
    },
  ];

  return (
    <section id="analytics" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #0B0F2F 0%, #1a1f4f 100%)",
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
              background: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Interaktiv Tahlil
          </h2>
          <p className="text-[#F1F5F9]/70 text-lg">
            O'z natijalaringizni kuzatib boring
          </p>
        </motion.div>

        {/* Chart Selector */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 rounded-xl bg-white/5 backdrop-blur-sm">
            {charts.map((chart, index) => (
              <button
                key={index}
                onClick={() => setActiveChart(index)}
                className={`px-6 py-3 rounded-lg transition-all ${
                  activeChart === index
                    ? "bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1] text-[#0B0F2F] font-semibold"
                    : "text-[#F1F5F9]/70 hover:text-[#F1F5F9]"
                }`}
              >
                {chart.title}
              </button>
            ))}
          </div>
        </div>

        {/* Chart Display */}
        <motion.div
          key={activeChart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div
            className="rounded-2xl p-8 backdrop-blur-xl border"
            style={{
              background: "rgba(15, 23, 42, 0.5)",
              borderColor: "rgba(212, 175, 55, 0.2)",
              boxShadow: "0 8px 32px 0 rgba(212, 175, 55, 0.1)",
            }}
          >
            {/* Chart Title */}
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-[#D4AF37] mb-2">
                {charts[activeChart].title}
              </h3>
              <p className="text-[#F1F5F9]/60">
                {charts[activeChart].description}
              </p>
            </div>

            {/* Charts */}
            <div className="h-80">
              {activeChart === 0 && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={scoreGrowthData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(241, 245, 249, 0.1)" />
                    <XAxis dataKey="month" stroke="#F1F5F9" />
                    <YAxis stroke="#F1F5F9" />
                    <Tooltip
                      contentStyle={{
                        background: "rgba(11, 15, 47, 0.9)",
                        border: "1px solid rgba(212, 175, 55, 0.3)",
                        borderRadius: "8px",
                        color: "#F1F5F9",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#D4AF37"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorScore)"
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}

              {activeChart === 1 && (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={subjectRadarData}>
                    <PolarGrid stroke="rgba(241, 245, 249, 0.2)" />
                    <PolarAngleAxis dataKey="subject" stroke="#F1F5F9" />
                    <PolarRadiusAxis stroke="#F1F5F9" />
                    <Radar
                      name="Natija"
                      dataKey="value"
                      stroke="#7C3AED"
                      fill="#7C3AED"
                      fillOpacity={0.6}
                      animationDuration={1500}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "rgba(11, 15, 47, 0.9)",
                        border: "1px solid rgba(124, 58, 237, 0.3)",
                        borderRadius: "8px",
                        color: "#F1F5F9",
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              )}

              {activeChart === 2 && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyActivityData}>
                    <defs>
                      <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={1} />
                        <stop offset="95%" stopColor="#7C3AED" stopOpacity={1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(241, 245, 249, 0.1)" />
                    <XAxis dataKey="day" stroke="#F1F5F9" />
                    <YAxis stroke="#F1F5F9" />
                    <Tooltip
                      contentStyle={{
                        background: "rgba(11, 15, 47, 0.9)",
                        border: "1px solid rgba(212, 175, 55, 0.3)",
                        borderRadius: "8px",
                        color: "#F1F5F9",
                      }}
                    />
                    <Bar
                      dataKey="tests"
                      fill="url(#colorBar)"
                      radius={[8, 8, 0, 0]}
                      animationDuration={1500}
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
              {[
                { label: "Jami testlar", value: "127", trend: "+12%" },
                { label: "O'rtacha ball", value: "1420", trend: "+8%" },
                { label: "Rank", value: "#95", trend: "+25" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div
                    className="text-2xl font-bold mb-1"
                    style={{
                      backgroundImage: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm text-[#F1F5F9]/60 mb-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-green-500">{stat.trend}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}