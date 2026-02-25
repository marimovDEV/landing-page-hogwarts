import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Aliyev Aziz",
    role: "9-sinf o'quvchisi",
    school: "Toshkent shahar 123-maktab",
    avatar: "AA",
    rating: 5,
    text: "Hogwarts platformasi orqali matematika bo'yicha bilimlarimni juda yaxshiladim. Real-time reyting menga motivatsiya beradi. Premium testlar ayniqsa foydali!",
    rank: "#29",
    improvement: "+150 ball",
  },
  {
    name: "Karimova Madina",
    role: "10-sinf o'quvchisi",
    school: "Samarqand 45-maktab",
    avatar: "KM",
    rating: 5,
    text: "Platforma juda professional! Interaktiv grafiklar va detalni tahlil yordamida zaif tomonlarimni topdim. Endi respublika bo'yicha top 50 dayaman!",
    rank: "#42",
    improvement: "+200 ball",
  },
  {
    name: "Tursunov Sardor",
    role: "11-sinf o'quvchisi",
    school: "Buxoro 78-maktab",
    avatar: "TS",
    rating: 5,
    text: "AI asistenti va shaxsiy tahlil funktsiyalari ajoyib! Har bir xatoni tushuntirib beradi. Olimpiada tayyorlovda katta yordam berdi.",
    rank: "#67",
    improvement: "+180 ball",
  },
  {
    name: "Rahimova Nilufar",
    role: "Maktab direktori",
    school: "Namangan 156-maktab",
    avatar: "RN",
    rating: 5,
    text: "Maktab dashboard orqali barcha o'quvchilarning natijalarini kuzatish oson. Viloyat bo'yicha taqqoslash va PDF reportlar juda qulay!",
    rank: "Maktab #12",
    improvement: "245 o'quvchi",
  },
  {
    name: "Ismoilov Jasur",
    role: "8-sinf o'quvchisi",
    school: "Farg'ona 89-maktab",
    avatar: "IJ",
    rating: 5,
    text: "Coin tizimi va premium testlar unlock qilish juda qiziqarli! Gamification tufayli har kuni testlar topshirishga qiziqaman.",
    rank: "#124",
    improvement: "+95 ball",
  },
  {
    name: "Abdullayeva Zarina",
    role: "9-sinf o'quvchisi",
    school: "Andijon 234-maktab",
    avatar: "AZ",
    rating: 5,
    text: "Eng zo'r narsa - har bir fandan alohida tahlil. Radar grafiklar yordamida qaysi fandan yaxshiroq ekanligimni ko'raman. Juda helpful!",
    rank: "#88",
    improvement: "+130 ball",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex space-x-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? "text-[#D4AF37] fill-[#D4AF37]" : "text-[#F1F5F9]/20"}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #0B0F2F 0%, #1a1f4f 100%)",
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
            O'quvchilar Fikri
          </h2>
          <p className="text-[#F1F5F9]/70 text-lg">
            25,000+ o'quvchi ishonadi
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              {/* Card */}
              <div
                className="relative rounded-2xl p-6 backdrop-blur-xl border h-full flex flex-col"
                style={{
                  background: "rgba(15, 23, 42, 0.5)",
                  borderColor: "rgba(212, 175, 55, 0.2)",
                  boxShadow: "0 8px 32px 0 rgba(212, 175, 55, 0.1)",
                }}
              >
                {/* Quote Icon */}
                <div className="absolute top-4 right-4 opacity-20">
                  <Quote size={40} className="text-[#D4AF37]" />
                </div>

                {/* Header */}
                <div className="flex items-start space-x-4 mb-4">
                  {/* Avatar */}
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center font-bold flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)",
                    }}
                  >
                    {testimonial.avatar}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h4 className="text-[#F1F5F9] font-semibold mb-1">
                      {testimonial.name}
                    </h4>
                    <p className="text-[#F1F5F9]/60 text-sm mb-1">
                      {testimonial.role}
                    </p>
                    <p className="text-[#F1F5F9]/50 text-xs">
                      {testimonial.school}
                    </p>
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-4">
                  <StarRating rating={testimonial.rating} />
                </div>

                {/* Text */}
                <p className="text-[#F1F5F9]/80 mb-4 flex-1 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="text-center">
                    <div
                      className="text-lg font-bold"
                      style={{
                        background: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {testimonial.rank}
                    </div>
                    <div className="text-xs text-[#F1F5F9]/50">Reyting</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-500">
                      {testimonial.improvement}
                    </div>
                    <div className="text-xs text-[#F1F5F9]/50">O'sish</div>
                  </div>
                </div>

                {/* Hover Glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    border: "2px solid rgba(212, 175, 55, 0.5)",
                    boxShadow: "0 0 30px rgba(212, 175, 55, 0.3)",
                  }}
                />
              </div>

              {/* Background Glow */}
              <div
                className="absolute -inset-2 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity -z-10"
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #7C3AED 100%)",
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-[#F1F5F9]/70 mb-4">
            Siz ham muvaffaqiyatli o'quvchilar safiga qo'shiling!
          </p>
          <motion.a
            href="https://www.hogwords.uz/auth/register"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-xl font-semibold inline-flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
              color: "#0B0F2F",
              boxShadow: "0 0 30px rgba(212, 175, 55, 0.3)",
            }}
          >
            Bepul Boshlash
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}