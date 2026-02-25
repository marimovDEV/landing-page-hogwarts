import { motion } from "motion/react";
import { Award, Star, Trophy } from "lucide-react";

const winners = [
    { id: 1, name: "Ogabek", rank: "1-o'rin", avatar: "O", color: "#FFD700" },
    { id: 2, name: "Dilnoza", rank: "2-o'rin", avatar: "D", color: "#C0C0C0" },
    { id: 3, name: "Javohir", rank: "3-o'rin", avatar: "J", color: "#CD7F32" },
    { id: 4, name: "Madina", rank: "4-o'rin", avatar: "M", color: "#4B0082" },
    { id: 5, name: "Aziz", rank: "5-o'rin", avatar: "A", color: "#4B0082" },
    { id: 6, name: "Zuhra", rank: "Top 10", avatar: "Z", color: "#4B0082" },
];

export function StoryWinners() {
    return (
        <section className="py-12 bg-[#0F0F1A] overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Trophy className="text-[#FFD700]" size={20} />
                        Haftalik G'oliblar
                    </h3>
                    <span className="text-xs text-[#FFD700] font-bold uppercase tracking-wider">Story Style</span>
                </div>

                <div className="flex space-x-6 overflow-x-auto pb-6 scrollbar-hide no-scrollbar">
                    {winners.map((winner, index) => (
                        <motion.div
                            key={winner.id}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center flex-shrink-0"
                        >
                            {/* Outer Ring */}
                            <div
                                className="w-20 h-20 rounded-full p-[3px] mb-2"
                                style={{
                                    background: `linear-gradient(45deg, ${winner.color}, #4B0082, #FFD700)`,
                                }}
                            >
                                {/* Avatar Container */}
                                <div className="w-full h-full rounded-full bg-[#0F0F1A] p-[2px]">
                                    <div
                                        className="w-full h-full rounded-full flex items-center justify-center font-bold text-xl text-white"
                                        style={{ background: winner.color === "#4B0082" ? "#1F1F3A" : `${winner.color}40` }}
                                    >
                                        {winner.avatar}
                                    </div>
                                </div>
                            </div>

                            <span className="text-[#F1F5F9] font-bold text-sm">{winner.name}</span>
                            <span className="text-xs text-[#FFD700]/70 font-medium">{winner.rank}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
