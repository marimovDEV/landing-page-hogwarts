import { motion } from "motion/react";
import { Home, Trophy, Plus, MessageSquare, User } from "lucide-react";

export function BottomNav() {
    const navItems = [
        { icon: Home, label: "Home", href: "#hero" },
        { icon: Trophy, label: "Olimpiada", href: "#directions" },
        { icon: Plus, label: "Add", href: "https://www.hogwords.uz/auth/register", isAction: true },
        { icon: MessageSquare, label: "Xabar", href: "#footer" },
        { icon: User, label: "Profil", href: "https://www.hogwords.uz/auth/register" },
    ];

    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden w-[90%] max-w-[400px]"
        >
            <div className="flex items-center justify-between px-6 py-4 rounded-3xl backdrop-blur-2xl border border-white/10 shadow-2xl"
                style={{
                    background: "rgba(15, 15, 26, 0.8)",
                    boxShadow: "0 8px 32px 0 rgba(75, 0, 130, 0.3)"
                }}>
                {navItems.map((item, index) => {
                    const Icon = item.icon;
                    if (item.isAction) {
                        return (
                            <motion.a
                                key={index}
                                href={item.href}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="w-14 h-14 rounded-full flex items-center justify-center -mt-10 border-4 border-[#0F0F1A] shadow-xl"
                                style={{
                                    background: "linear-gradient(135deg, #FFD700 0%, #F4E5A1 100%)",
                                }}
                            >
                                <Icon className="text-[#0F0F1A]" size={28} />
                            </motion.a>
                        );
                    }
                    return (
                        <motion.a
                            key={index}
                            href={item.href}
                            whileTap={{ scale: 0.8 }}
                            className="flex flex-col items-center gap-1 group"
                        >
                            <Icon className="text-[#F1F5F9]/60 group-hover:text-[#FFD700] transition-colors" size={24} />
                            <span className="text-[10px] text-[#F1F5F9]/40 group-hover:text-[#FFD700] transition-colors font-medium">
                                {item.label}
                            </span>
                        </motion.a>
                    );
                })}
            </div>
        </motion.div>
    );
}
