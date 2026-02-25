import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Trophy, Medal, Award } from "lucide-react";

interface Student {
  id: number;
  name: string;
  score: number;
  rank: number;
  prevRank: number;
  avatar: string;
}

const initialStudents: Student[] = [
  { id: 1, name: "Aliyev Aziz", score: 1480, rank: 1, prevRank: 2, avatar: "AA" },
  { id: 2, name: "Karimova Madina", score: 1465, rank: 2, prevRank: 1, avatar: "KM" },
  { id: 3, name: "Tursunov Sardor", score: 1452, rank: 3, prevRank: 3, avatar: "TS" },
  { id: 4, name: "Rahimova Nilufar", score: 1448, rank: 4, prevRank: 5, avatar: "RN" },
  { id: 5, name: "Ismoilov Jasur", score: 1435, rank: 5, prevRank: 4, avatar: "IJ" },
];

export function LiveLeaderboard() {
  const [students, setStudents] = useState(initialStudents);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="text-[#D4AF37]" size={20} />;
    if (rank === 2) return <Medal className="text-[#C0C0C0]" size={20} />;
    if (rank === 3) return <Award className="text-[#CD7F32]" size={20} />;
    return <span className="text-[#D4AF37] font-bold text-sm">{rank}</span>;
  };

  const visibleStudents = students;

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5 }}
      className="relative"
    >
      {/* Glassmorphism Card */}
      <div
        className="relative rounded-2xl p-6 backdrop-blur-xl border overflow-hidden"
        style={{
          background: "rgba(15, 23, 42, 0.5)",
          borderColor: "rgba(212, 175, 55, 0.2)",
          boxShadow: "0 8px 32px 0 rgba(212, 175, 55, 0.1)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3
            className="text-2xl font-bold text-center mb-2"
            style={{
              backgroundImage: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Live Reyting
          </h3>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-3 h-3 bg-green-500 rounded-full"
          />
        </div>

        {/* Leaderboard List */}
        <div className="space-y-3">
          {visibleStudents.map((student, index) => {
            const rankChange = student.prevRank - student.rank;
            const isUp = rankChange > 0;
            const isDown = rankChange < 0;

            return (
              <motion.div
                key={`${student.id}-${tick}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-3 p-3 rounded-lg backdrop-blur-sm hover:bg-white/5 transition-colors"
                style={{
                  background: index === 0 ? "rgba(212, 175, 55, 0.1)" : "transparent",
                }}
              >
                {/* Rank */}
                <div className="flex items-center justify-center w-10 h-10">
                  {getRankIcon(student.rank) || (
                    <span className="text-[#D4AF37] font-bold">{student.rank}</span>
                  )}
                </div>

                {/* Avatar */}
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm"
                  style={{
                    background: "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)",
                  }}
                >
                  {student.avatar}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="text-[#F1F5F9] font-medium">{student.name}</div>
                  <div className="text-[#F1F5F9]/60 text-sm">{student.score} ball</div>
                </div>

                {/* Rank Change */}
                <div className="flex items-center space-x-1">
                  {isUp && (
                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="flex items-center text-green-500"
                    >
                      <TrendingUp size={16} />
                      <span className="text-sm ml-1">{Math.abs(rankChange)}</span>
                    </motion.div>
                  )}
                  {isDown && (
                    <motion.div
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="flex items-center text-red-500"
                    >
                      <TrendingDown size={16} />
                      <span className="text-sm ml-1">{Math.abs(rankChange)}</span>
                    </motion.div>
                  )}
                  {!isUp && !isDown && (
                    <div className="text-[#F1F5F9]/40 text-sm">—</div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <a
            href="#leaderboard"
            className="text-[#D4AF37] hover:text-[#F4E5A1] transition-colors text-sm font-medium"
          >
            To'liq reytingni ko'rish →
          </a>
        </div>

        {/* Glow Effect */}
        <div
          className="absolute -inset-1 rounded-2xl opacity-20 blur-xl -z-10"
          style={{
            background: "linear-gradient(135deg, #D4AF37 0%, #7C3AED 100%)",
          }}
        />
      </div>
    </motion.div>
  );
}