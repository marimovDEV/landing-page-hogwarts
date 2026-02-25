import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { XCircle, CheckCircle2, Sparkles } from "lucide-react";

const comparisons = [
    {
        feature: "Motivatsiya",
        traditional: "Faqat qog'oz sertifikat",
        hogwarts: "Real pul va qimmatbaho sovrinlar",
    },
    {
        feature: "Reyting",
        traditional: "Hech qanday tahlil yo'q",
        hogwarts: "Respublika miqyosidagi Live Leaderboard",
    },
    {
        feature: "Sifat",
        traditional: "Eski savollar to'plami",
        hogwarts: "Ekspertlar tomonidan tuzilgan premium testlar",
    },
    {
        feature: "Boshqaruv",
        traditional: "Qog'ozbozlik va kechikishlar",
        hogwarts: "To'liq avtomatlashtirilgan tekshiruv tizimi",
    },
];

export function ComparisonSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <section id="comparison" className="py-24 relative overflow-hidden bg-[#0B0F2F]">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-16"
                >
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{
                            backgroundImage: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        Nima uchun HOGWARTS?
                    </h2>
                    <p className="text-[#F1F5F9]/70 text-lg max-w-2xl mx-auto">
                        Biz oddiy test platformasi emasmiz. Biz ta'limni haqiqiy musobaqa
                        va raqobat ruhi bilan birlashtiramiz.
                    </p>
                </motion.div>

                <div ref={ref} className="max-w-5xl mx-auto">
                    {/* Table Header */}
                    <div className="grid grid-cols-3 gap-4 mb-6 px-6 py-4 rounded-xl bg-white/5 border border-white/10 hidden md:grid">
                        <div className="text-[#F1F5F9]/60 font-medium">Xususiyat</div>
                        <div className="text-red-400 font-bold text-center">Oddiy Platformalar</div>
                        <div className="text-[#D4AF37] font-bold text-center flex items-center justify-center gap-2">
                            <Sparkles size={18} /> HOGWARTS
                        </div>
                    </div>

                    {/* Comparison Rows */}
                    <div className="space-y-4">
                        {comparisons.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: index * 0.1 }}
                                className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                            >
                                <div className="text-[#F1F5F9] font-bold md:font-medium flex items-center">
                                    {item.feature}
                                </div>

                                <div className="flex flex-col md:items-center gap-2">
                                    <span className="text-xs text-[#F1F5F9]/40 md:hidden">Oddiy Platformalar:</span>
                                    <div className="flex items-center gap-3 text-red-400/80">
                                        <XCircle size={18} className="flex-shrink-0" />
                                        <span className="text-sm">{item.traditional}</span>
                                    </div>
                                </div>

                                <div className="flex flex-col md:items-center gap-2">
                                    <span className="text-xs text-[#F1F5F9]/40 md:hidden">HOGWARTS:</span>
                                    <div className="flex items-center gap-3 text-[#D4AF37]">
                                        <CheckCircle2 size={18} className="flex-shrink-0" />
                                        <span className="text-sm font-bold">{item.hogwarts}</span>
                                    </div>
                                </div>

                                {/* Vertical Divider for Desktop */}
                                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-px h-12 bg-white/10 hidden md:block" />
                                <div className="absolute top-1/2 left-2/3 -translate-y-1/2 w-px h-12 bg-white/10 hidden md:block" />
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.5 }}
                        className="mt-16 text-center"
                    >
                        <motion.a
                            href="https://www.hogwords.uz/auth/register"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-xl text-lg font-bold inline-flex items-center justify-center gap-3"
                            style={{
                                background: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                                color: "#0B0F2F",
                                boxShadow: "0 0 40px rgba(212, 175, 55, 0.3)",
                            }}
                        >
                            Haqiqiy Raqobatni Boshlash
                        </motion.a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
