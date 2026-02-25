import { motion } from "motion/react";
import { Trophy, ShoppingBag } from "lucide-react";

interface DirectionToggleProps {
    mode: "olimpiada" | "marketplace";
    setMode: (mode: "olimpiada" | "marketplace") => void;
}

export function DirectionToggle({ mode, setMode }: DirectionToggleProps) {
    return (
        <div className="flex justify-center mb-12">
            <div className="relative p-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-2">
                {/* Active Background Slide */}
                <motion.div
                    className="absolute inset-y-1 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4E5A1]"
                    initial={false}
                    animate={{
                        x: mode === "olimpiada" ? 0 : "calc(100% + 8px)",
                        width: mode === "olimpiada" ? "200px" : "200px",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />

                {/* Olimpiada Button */}
                <button
                    onClick={() => setMode("olimpiada")}
                    className={`relative z-10 px-6 py-3 rounded-xl flex items-center gap-2 font-bold transition-colors w-[200px] justify-center ${mode === "olimpiada" ? "text-[#0B0F2F]" : "text-[#F1F5F9]/50 hover:text-[#F1F5F9]"
                        }`}
                >
                    <Trophy size={20} />
                    Milliy Olimpiada
                </button>

                {/* Marketplace Button */}
                <button
                    onClick={() => setMode("marketplace")}
                    className={`relative z-10 px-6 py-3 rounded-xl flex items-center gap-2 font-bold transition-colors w-[200px] justify-center ${mode === "marketplace" ? "text-[#0B0F2F]" : "text-[#F1F5F9]/50 hover:text-[#F1F5F9]"
                        }`}
                >
                    <ShoppingBag size={20} />
                    EdTech Marketplace
                </button>
            </div>
        </div>
    );
}
