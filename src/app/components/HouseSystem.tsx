import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Sparkles, Shield, Zap, Leaf, Award, BarChart3 } from "lucide-react";

const houses = [
    {
        id: "raven",
        name: "Raven",
        subject: "Matematika & IQ",
        icon: Shield,
        color: "#3B82F6",
        description: "Mantiqiy fikrlash va aniq fanlar bilimdonlari uchun.",
        gradient: "linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)",
    },
    {
        id: "phoenix",
        name: "Phoenix",
        subject: "Ingliz tili",
        icon: Zap,
        color: "#FCA311",
        description: "Xalqaro muloqot va chet tillari chempionlari uchun.",
        gradient: "linear-gradient(135deg, #B45309 0%, #FCA311 100%)",
    },
    {
        id: "titan",
        name: "Titan",
        subject: "Fizika & Kimyo",
        icon: Award,
        color: "#EF4444",
        description: "Tabiiy fanlar va tajribalar ustasi bo'lmoqchi bo'lganlar uchun.",
        gradient: "linear-gradient(135deg, #991B1B 0%, #EF4444 100%)",
    },
    {
        id: "emerald",
        name: "Emerald",
        subject: "Biologiya",
        icon: Leaf,
        color: "#10B981",
        description: "Hayotiy fanlar va tabiat qonunlarini o'rganuvchilar uchun.",
        gradient: "linear-gradient(135deg, #065F46 0%, #10B981 100%)",
    },
];

export function HouseSystem() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });
    const [selectedHouse, setSelectedHouse] = useState(houses[0]);

    return (
        <section id="houses" className="py-24 relative overflow-hidden bg-[#0D1B2A]">
            {/* Background patterns */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FCA311] rounded-full blur-[150px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#3B82F6] rounded-full blur-[150px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-1 rounded-full bg-[#FCA311]/20 text-[#FCA311] text-sm font-bold mb-4 border border-[#FCA311]/30">
                        Gamifikatsiya
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                        House System: O'z jamoangni tanla
                    </h2>
                    <p className="text-[#F1F5F9]/70 text-lg max-w-2xl mx-auto">
                        Yo'nalishingizga mos hovlini tanlang, ballar yig'ing va haftalik reytingda
                        xona (House) sharafini himoya qiling.
                    </p>
                </motion.div>

                <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* House Selection Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {houses.map((house) => {
                            const Icon = house.icon;
                            const isSelected = selectedHouse.id === house.id;
                            return (
                                <motion.button
                                    key={house.id}
                                    onClick={() => setSelectedHouse(house)}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`p-6 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group ${isSelected
                                            ? "border-transparent"
                                            : "border-white/10 bg-white/5 hover:border-white/20"
                                        }`}
                                    style={{
                                        background: isSelected ? house.gradient : "rgba(255, 255, 255, 0.05)",
                                    }}
                                >
                                    <Icon
                                        className={`mb-4 transition-colors ${isSelected ? "text-white" : ""}`}
                                        style={{ color: isSelected ? "white" : house.color }}
                                        size={32}
                                    />
                                    <h4 className={`text-xl font-bold mb-1 ${isSelected ? "text-white" : "text-[#F1F5F9]"}`}>
                                        {house.name}
                                    </h4>
                                    <p className={`text-xs ${isSelected ? "text-white/80" : "text-[#F1F5F9]/40"}`}>
                                        {house.subject}
                                    </p>

                                    {/* Pulse for selected */}
                                    {isSelected && (
                                        <motion.div
                                            layoutId="pulse"
                                            className="absolute inset-0 bg-white/20"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: [0, 0.3, 0] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* House Details Panel */}
                    <motion.div
                        key={selectedHouse.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-8 md:p-12 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div
                                className="w-20 h-20 rounded-2xl flex items-center justify-center"
                                style={{ background: selectedHouse.gradient }}
                            >
                                <selectedHouse.icon className="text-white" size={40} />
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-white mb-1">
                                    {selectedHouse.name} House
                                </h3>
                                <p className="text-[#FCA311] font-semibold">{selectedHouse.subject} yo'nalishi</p>
                            </div>
                        </div>

                        <p className="text-[#F1F5F9]/70 text-lg mb-8 leading-relaxed">
                            {selectedHouse.description} Har bir topshirilgan test va yutilgan olimpiada
                            jamoangizga ballar (XP) olib keladi.
                        </p>

                        <div className="grid grid-cols-2 gap-6 mb-10">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="flex items-center gap-2 mb-2">
                                    <BarChart3 className="text-[#FCA311]" size={18} />
                                    <span className="text-sm font-bold text-white">XP Boost</span>
                                </div>
                                <div className="text-2xl font-bold text-white">2.5x</div>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="flex items-center gap-2 mb-2">
                                    <Sparkles className="text-[#FCA311]" size={18} />
                                    <span className="text-sm font-bold text-white">Rewards</span>
                                </div>
                                <div className="text-2xl font-bold text-white">Level 12</div>
                            </div>
                        </div>

                        <motion.a
                            href="https://www.hogwords.uz/auth/register"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-4 rounded-xl font-bold text-center inline-block"
                            style={{ background: selectedHouse.gradient, color: "white" }}
                        >
                            Ushbu House'ga qo'shilish
                        </motion.a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
