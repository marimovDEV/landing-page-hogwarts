import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Trophy, GraduationCap, ShoppingBag, ArrowRight } from "lucide-react";

const directions = [
    {
        title: "Milliy Olimpiada",
        description: "Adolatli test, Respublika miqyosidagi reyting va rasmiy sertifikatlar.",
        icon: Trophy,
        color: "#FCA311",
        benefits: ["Avtomatik tekshiruv", "Real-time liderlar jadvali", "Qimmatbaho sovrinlar"],
    },
    {
        title: "Mentor Platforma",
        description: "Professional ustozlardan maxsus tayyorlov va individual mentorlik.",
        icon: GraduationCap,
        color: "#3B82F6",
        benefits: ["Sertifikatlangan mentorlar", "Jonli darslar", "Shaxsiy o'sish rejasi"],
    },
    {
        title: "Digital Marketplace",
        description: "Test banklar, PDF materiallar va olimpiada tayyorlov paketlari.",
        icon: ShoppingBag,
        color: "#8B5CF6",
        benefits: ["10,000+ test savollari", "Ekspert materiallari", "Tayyor o'quv paketlar"],
    },
];

export function PlatformDirections() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <section id="directions" className="py-24 relative overflow-hidden bg-[#0D1B2A]">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#FCA311]">
                        Ekotizim Yo'nalishlari
                    </h2>
                    <p className="text-[#F1F5F9]/70 text-lg max-w-2xl mx-auto">
                        Hogwarts - bu nafaqat platforma, balki sizning ta'lim va muvaffaqiyat yo'lingizdagi
                        to'liq ekotizimdir.
                    </p>
                </motion.div>

                <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {directions.map((dir, index) => {
                        const Icon = dir.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="group relative h-full"
                            >
                                <div
                                    className="relative h-full rounded-3xl p-8 backdrop-blur-xl border overflow-hidden flex flex-col"
                                    style={{
                                        background: "rgba(255, 255, 255, 0.03)",
                                        borderColor: "rgba(252, 163, 17, 0.1)",
                                    }}
                                >
                                    <div
                                        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110"
                                        style={{
                                            background: `linear-gradient(135deg, ${dir.color}20 0%, ${dir.color}40 100%)`,
                                            border: `1px solid ${dir.color}40`,
                                        }}
                                    >
                                        <Icon style={{ color: dir.color }} size={32} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-[#F1F5F9] mb-4">
                                        {dir.title}
                                    </h3>
                                    <p className="text-[#F1F5F9]/60 mb-6 flex-1">
                                        {dir.description}
                                    </p>

                                    <ul className="space-y-3 mb-8">
                                        {dir.benefits.map((benefit, bIndex) => (
                                            <li key={bIndex} className="flex items-center gap-2 text-sm text-[#F1F5F9]/80">
                                                <div className="w-1.5 h-1.5 rounded-full" style={{ background: dir.color }} />
                                                {benefit}
                                            </li>
                                        ))}
                                    </ul>

                                    <motion.a
                                        href="https://www.hogwords.uz/auth/register"
                                        className="inline-flex items-center gap-2 font-bold transition-colors group/link"
                                        style={{ color: dir.color }}
                                    >
                                        Batafsil ma'lumot
                                        <ArrowRight className="transition-transform group-hover/link:translate-x-1" size={18} />
                                    </motion.a>

                                    {/* Hover Glow */}
                                    <motion.div
                                        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                        style={{
                                            boxShadow: `inset 0 0 40px ${dir.color}15`,
                                            border: `1px solid ${dir.color}40`,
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
