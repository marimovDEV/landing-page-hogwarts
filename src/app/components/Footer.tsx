import { motion } from "motion/react";
import { Instagram, Send, Youtube, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Send, href: "#", label: "Telegram" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  const footerLinks = [
    {
      title: "Platforma",
      links: [
        { label: "Fanlar", href: "#subjects" },
        { label: "Reyting", href: "#leaderboard" },
        { label: "Statistika", href: "#analytics" },
        { label: "Narxlar", href: "#pricing" },
      ],
    },
    {
      title: "Kompaniya",
      links: [
        { label: "Biz haqimizda", href: "#about" },
        { label: "Jamoamiz", href: "#team" },
        { label: "Yangiliklar", href: "#news" },
        { label: "Aloqa", href: "#contact" },
      ],
    },
    {
      title: "Qo'llab-quvvatlash",
      links: [
        { label: "Yordam markazi", href: "#help" },
        { label: "FAQ", href: "#faq" },
        { label: "Qo'llanma", href: "#guide" },
        { label: "API Docs", href: "#api" },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden pt-20 pb-8">
      {/* Deep Gradient Background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, #0B0F2F 0%, #050816 50%, #000000 100%)",
        }}
      />

      {/* Shimmer Divider */}
      <div className="absolute top-0 left-0 right-0 h-px">
        <motion.div
          className="h-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, #D4AF37, transparent)",
          }}
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div className="container mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3
                className="text-3xl font-bold mb-4"
                style={{
                  backgroundImage: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                HOGWARTS
              </h3>
              <p className="text-[#F1F5F9]/70 mb-6">
                O'zbekistondagi eng yirik olimpiada platformasi. Bilimingizni
                sinang va reytingda yuqoriga chiqing.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{
                        scale: 1.2,
                        boxShadow: "0 0 20px rgba(212, 175, 55, 0.5)",
                      }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(124, 58, 237, 0.2))",
                        border: "1px solid rgba(212, 175, 55, 0.3)",
                      }}
                      aria-label={social.label}
                    >
                      <Icon className="text-[#D4AF37]" size={18} />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="text-[#D4AF37] font-semibold mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-[#F1F5F9]/70 hover:text-[#D4AF37] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl p-8 mb-12"
          style={{
            background:
              "linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(124, 58, 237, 0.1))",
            border: "1px solid rgba(212, 175, 55, 0.2)",
          }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-[#D4AF37] mb-2">
              Yangiliklar uchun obuna bo'ling
            </h3>
            <p className="text-[#F1F5F9]/70 mb-6">
              Har hafta yangi olimpiadalar va maxsus takliflar haqida bilib
              boring
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Email manzilingiz"
                className="flex-1 px-4 py-3 rounded-lg bg-white/5 border text-[#F1F5F9] placeholder:text-[#F1F5F9]/50 focus:outline-none focus:border-[#D4AF37] transition-colors"
                style={{
                  borderColor: "rgba(212, 175, 55, 0.3)",
                }}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-lg font-semibold"
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                  color: "#0B0F2F",
                }}
              >
                Obuna
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Mail, text: "info@hogwarts.uz" },
            { icon: Phone, text: "+998 99 123 45 67" },
            { icon: MapPin, text: "Toshkent, O'zbekiston" },
          ].map((contact, index) => {
            const Icon = contact.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-center space-x-3 text-[#F1F5F9]/70"
              >
                <Icon className="text-[#D4AF37]" size={20} />
                <span>{contact.text}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#F1F5F9]/50 text-sm mb-4 md:mb-0">
            © 2026 HOGWARTS. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex space-x-6 text-sm">
            <a
              href="#privacy"
              className="text-[#F1F5F9]/50 hover:text-[#D4AF37] transition-colors"
            >
              Maxfiylik siyosati
            </a>
            <a
              href="#terms"
              className="text-[#F1F5F9]/50 hover:text-[#D4AF37] transition-colors"
            >
              Foydalanish shartlari
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}