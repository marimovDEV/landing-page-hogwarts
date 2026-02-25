import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Wallet, Smartphone, GraduationCap, Trophy } from "lucide-react";

const prizes = [
    {
        title: "Pul Mukofotlari",
        description: "Har bir olimpiada g'oliblariga naqd pul mukofotlari",
        icon: Wallet,
        image: "/Users/ogabek/.gemini/antigravity/brain/3e47098d-c96e-45cf-9cdc-0071a5fe6671/cash_prize_reward_v2.png", // Fallback to placeholder if needed
        value: "1,000,000 - 10,000,000 so'm",
        color: "#FFD700",
    },
    {
        title: "Smartfonlar",
        description: "Eng yuqori natija ko'rsatgan o'quvchilarga iPhone va Samsung",
        icon: Smartphone,
        image: "/Users/ogabek/.gemini/antigravity/brain/3e47098d-c96e-45cf-9cdc-0071a5fe6671/smartphone_reward_1772001353671.png",
        value: "iPhone 16 Pro / S24 Ultra",
        color: "#7C3AED",
    },
    {
        title: "Stipendiyalar",
        description: "Universitet va o'quv markazlari uchun maxsus grantlar",
        icon: GraduationCap,
        image: "https://images.unsplash.com/photo-1523240715639-9942f3fcd484?w=800&h=600&fit=crop",
        value: "100% G'oliblik Granti",
        color: "#FFD700",
    },
    {
        title: "Maxsus Kuboklar",
        description: "Respublika bosqichi g'oliblariga oltin qoplamali kuboklar",
        icon: Trophy,
        image: "/Users/ogabek/.gemini/antigravity/brain/3e47098d-c96e-45cf-9cdc-0071a5fe6671/gold_trophy_reward_v2_1772001457236.png",
        value: "Hogwarts Champion Cup",
        color: "#7C3AED",
    },
];

export function PrizeSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <section id="prizes" className="py-24 relative overflow-hidden bg-[#0F0F1A]">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-16"
                >
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{
                            backgroundImage: "linear-gradient(135deg, #FFD700 0%, #F4E5A1 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        G'oliblar uchun Sovrinlar
                    </h2>
                    <p className="text-[#F1F5F9]/70 text-lg max-w-2xl mx-auto">
                        Bilimingiz nafaqat reyting, balki real qimmatbaho mukofotlarga ham loyiq.
                        Hogwarts bilan orzularingizga yaqinlashing.
                    </p>
                </motion.div>

                <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {prizes.map((prize, index) => {
                        const Icon = prize.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="group h-full"
                            >
                                <div
                                    className="relative h-full rounded-2xl p-6 backdrop-blur-xl border overflow-hidden flex flex-col"
                                    style={{
                                        background: "rgba(11, 15, 47, 0.4)",
                                        borderColor: "rgba(212, 175, 55, 0.2)",
                                    }}
                                >
                                    <div className="relative h-48 mb-6 rounded-xl overflow-hidden">
                                        <img
                                            src={prize.image}
                                            alt={prize.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop";
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F2F] to-transparent opacity-60" />
                                        <div
                                            className="absolute top-4 right-4 w-10 h-10 rounded-lg flex items-center justify-center backdrop-blur-md border border-white/20"
                                            style={{ background: prize.color }}
                                        >
                                            <Icon className="text-white" size={20} />
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold text-[#F1F5F9] mb-2">
                                        {prize.title}
                                    </h3>
                                    <p className="text-[#F1F5F9]/60 text-sm mb-4 flex-1">
                                        {prize.description}
                                    </p>
                                    <div
                                        className="mt-auto pt-4 border-t border-white/10 font-bold text-lg"
                                        style={{ color: prize.color }}
                                    >
                                        {prize.value}
                                    </div>

                                    {/* Hover Glow */}
                                    <motion.div
                                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                        style={{
                                            border: `2px solid ${prize.color}60`,
                                            boxShadow: `0 0 30px ${prize.color}30`,
                                        }}
                                    />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
