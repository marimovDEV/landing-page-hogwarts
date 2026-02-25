import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap, Users, School, CheckCircle2 } from "lucide-react";

const audiences = [
    {
        title: "O'quvchi",
        icon: GraduationCap,
        benefits: [
            "Milliy darajadagi olimpiadalar",
            "Real vaqtda Respublika reytingi",
            "Qimmatbaho sovrinlar (iPhone, Cash)",
            "Portfolio uchun rasmiy sertifikat",
        ],
        color: "#D4AF37",
        cta: "Sovrin yutishni boshlash",
    },
    {
        title: "O'qituvchi",
        icon: Users,
        benefits: [
            "Kurslar orqali daromad tizimi",
            "Avtomatik test tekshirish",
            "Sertifikatlangan mentor statusi",
            "Shaxsiy brendni rivojlantirish",
        ],
        color: "#7C3AED",
        cta: "Mentor bo'lish",
    },
    {
        title: "Maktab",
        icon: School,
        benefits: [
            "Maktablararo milliy reyting",
            "O'quvchilar natijalari tahlili",
            "Prestig va nufuzni oshirish",
            "Metodik qo'llab-quvvatlash",
        ],
        color: "#D4AF37",
        cta: "Hamkorlik qilish",
    },
];

export function TargetAudience() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <section id="about" className="py-24 relative overflow-hidden">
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
                        HOGWARTS nima?
                    </h2>
                    <p className="text-[#F1F5F9]/70 text-lg max-w-3xl mx-auto">
                        Biz shunchaki online kurs platformasi emasmiz. Biz - raqobat, bilim va
                        haqiqiy natijalar birlashgan milliy ekotizimmiz.
                    </p>
                </motion.div>

                <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {audiences.map((audience, index) => {
                        const Icon = audience.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.2 }}
                                whileHover={{ y: -10 }}
                                className="relative group h-full"
                            >
                                <div
                                    className="relative h-full rounded-2xl p-8 backdrop-blur-xl border overflow-hidden"
                                    style={{
                                        background: "rgba(15, 23, 42, 0.5)",
                                        borderColor: `${audience.color}30`,
                                        boxShadow: `0 8px 32px 0 ${audience.color}10`,
                                    }}
                                >
                                    <div
                                        className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
                                        style={{
                                            background: `linear-gradient(135deg, ${audience.color} 0%, ${audience.color}dd 100%)`,
                                        }}
                                    >
                                        <Icon className="text-white" size={32} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-[#F1F5F9] mb-6">
                                        {audience.title}
                                    </h3>

                                    <ul className="space-y-4 mb-8">
                                        {audience.benefits.map((benefit, bIndex) => (
                                            <li key={bIndex} className="flex items-start gap-3">
                                                <CheckCircle2
                                                    className="mt-1 flex-shrink-0"
                                                    size={18}
                                                    style={{ color: audience.color }}
                                                />
                                                <span className="text-[#F1F5F9]/80 text-sm leading-relaxed">
                                                    {benefit}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>

                                    <motion.a
                                        href="https://www.hogwords.uz/auth/register"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-full py-3 rounded-lg font-semibold flex items-center justify-center border transition-all"
                                        style={{
                                            borderColor: audience.color,
                                            color: audience.color,
                                        }}
                                    >
                                        {audience.cta}
                                    </motion.a>

                                    {/* Glow Effect */}
                                    <motion.div
                                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                        style={{
                                            border: `2px solid ${audience.color}`,
                                            boxShadow: `0 0 30px ${audience.color}30`,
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
