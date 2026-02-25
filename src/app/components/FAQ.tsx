import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "O'quvchilar uchun haqiqatan bepulmi?",
    answer:
      "Ha, 100% bepul! HOGWARTS platformasida barcha o'quvchilar bepul ro'yxatdan o'tadilar, bepul kurslarni o'rganadilar va rasmiy sertifikatlar oladilar. Hech qanday yashirin to'lov yoki kredit karta talab qilinmaydi. Bizning maqsadimiz - ta'limni hamma uchun ochiq qilish.",
  },
  {
    question: "O'qituvchilar qanday daromad qilishlari mumkin?",
    answer:
      "O'qituvchilar yillik to'lov to'lab, platformada o'z kurslarini joylashlari mumkin. Starter rejada 299,000 so'm/yil (15% komissiya), Professional rejada 599,000 so'm/yil (10% komissiya), Enterprise rejada 1,200,000 so'm/yil (5% komissiya). Har bir kurs sotuvidan o'qituvchi to'liq daromad oladi.",
  },
  {
    question: "Sertifikatlar rasmiy hisoblanadimi?",
    answer:
      "Ha! Barcha sertifikatlar HOGWARTS platformasi tomonidan beriladi va professional o'qituvchilar tomonidan tasdiqlanadi. Har bir sertifikatda kurs nomi, o'qituvchi, tugallash sanasi va noyob identifikatsiya kodi ko'rsatiladi. Sertifikatlarni portfolio va CV ga qo'shishingiz mumkin.",
  },
  {
    question: "Qanday kurslar mavjud?",
    answer:
      "Platformada maktab fanlaridan (matematika, fizika, ona tili, ingliz tili, kimyo, biologiya) tortib, zamonaviy texnologiyalargacha (Python, JavaScript, Web Development, Mobile Development, AI/ML, Data Analytics) va biznes yo'nalishlarigacha (Digital Marketing, UI/UX Design) 100+ kurslar mavjud.",
  },
  {
    question: "Kurslarni tugatish uchun qancha vaqt kerak?",
    answer:
      "Har bir kurs turlicha. O'rtacha bepul kurslar 5-12 soat, 25-55 dars orasida. Siz o'z tezligingizda o'rganishingiz mumkin - hech qanday deadline yo'q. Kursni bir necha kun yoki bir necha hafta ichida tugatishingiz mumkin.",
  },
  {
    question: "Reyting tizimi qanday ishlaydi?",
    answer:
      "Har bir test va kurs bajarilganda sizning reytingingiz avtomatik yangilanadi. Reyting testlar soni, to'g'ri javoblar foizi, kurslarni tugatish, va davomiylikka asoslanadi. Respublika bo'yicha eng yaxshi o'quvchilar va o'qituvchilar leaderboard da ko'rinadi.",
  },
  {
    question: "O'qituvchi sifatida qanday qilib boshlash mumkin?",
    answer:
      "O'qituvchilar uchun maxsus sahifamizdan ro'yxatdan o'ting, o'zingizga mos rejani tanlang va darhol kurs yaratishni boshlang. Platformamiz video hosting, sertifikat yaratish, to'lov integratsiyasi va student management funksiyalarini taqdim etadi. Technical bilim shart emas!",
  },
  {
    question: "To'lovlar qanday amalga oshiriladi?",
    answer:
      "O'qituvchilar yillik to'lovni bank kartasi, naqd yoki online to'lov orqali amalga oshirishlari mumkin. Kurs sotuvlaridan olingan pul avtomatik o'qituvchi hisobiga o'tkaziladi (komissiya ayirilgandan keyin). To'lovlar xavfsiz va shifrlangan.",
  },
];

export function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #1a1f4f 0%, #0B0F2F 100%)",
          }}
        />
      </div>

      <div ref={ref} className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              backgroundImage: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Ko'p So'raladigan Savollar
          </h2>
          <p className="text-[#F1F5F9]/70 text-lg">
            Platformamiz haqida tez-tez so'raladigan savollarga javoblar
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Question Button */}
                <motion.button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 rounded-2xl backdrop-blur-xl border transition-all"
                  style={{
                    background: isOpen
                      ? "rgba(212, 175, 55, 0.1)"
                      : "rgba(15, 23, 42, 0.5)",
                    borderColor: isOpen
                      ? "rgba(212, 175, 55, 0.5)"
                      : "rgba(212, 175, 55, 0.2)",
                    boxShadow: isOpen
                      ? "0 8px 32px 0 rgba(212, 175, 55, 0.2)"
                      : "none",
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-[#F1F5F9] pr-4">
                      {faq.question}
                    </h3>

                    {/* Icon */}
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{
                        background: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                      }}
                    >
                      {isOpen ? (
                        <Minus className="text-[#0B0F2F]" size={20} />
                      ) : (
                        <Plus className="text-[#0B0F2F]" size={20} />
                      )}
                    </motion.div>
                  </div>
                </motion.button>

                {/* Answer */}
                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0">
                    <p className="text-[#F1F5F9]/80 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>

                {/* Glow Effect */}
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    className="absolute -inset-1 rounded-2xl blur-xl -z-10"
                    style={{
                      background: "linear-gradient(135deg, #D4AF37 0%, #7C3AED 100%)",
                    }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-[#F1F5F9]/70 mb-4">
            Savolingizga javob topa olmadingizmi?
          </p>
          <a
            href="#contact"
            className="text-[#D4AF37] hover:text-[#F4E5A1] transition-colors font-semibold"
          >
            Biz bilan bog'laning →
          </a>
        </motion.div>
      </div>
    </section>
  );
}