import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import {
  Play,
  Clock,
  Award,
  BookOpen,
  Star,
  Users,
  CheckCircle,
} from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Python Basics - Dasturlashni Boshlash",
    instructor: "Aziza Karimova",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&h=450&fit=crop",
    duration: "8 soat",
    lessons: 42,
    students: 1250,
    rating: 4.9,
    category: "Dasturlash",
    level: "Boshlang'ich",
    color: "#3B82F6",
  },
  {
    id: 2,
    title: "HTML & CSS - Web Dizayn Asoslari",
    instructor: "Jasur Rasulov",
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=450&fit=crop",
    duration: "6 soat",
    lessons: 35,
    students: 2100,
    rating: 4.8,
    category: "Web Development",
    level: "Boshlang'ich",
    color: "#10B981",
  },
  {
    id: 3,
    title: "Figma - UI/UX Dizayn",
    instructor: "Malika Turgunova",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=450&fit=crop",
    duration: "10 soat",
    lessons: 48,
    students: 1800,
    rating: 5.0,
    category: "Dizayn",
    level: "Boshlang'ich",
    color: "#EC4899",
  },
  {
    id: 4,
    title: "Excel - Ma'lumotlar Tahlili",
    instructor: "Sardor Abdullayev",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop",
    duration: "5 soat",
    lessons: 28,
    students: 3200,
    rating: 4.7,
    category: "Data Analytics",
    level: "Boshlang'ich",
    color: "#F97316",
  },
  {
    id: 5,
    title: "Digital Marketing Asoslari",
    instructor: "Nilufar Rahimova",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&h=450&fit=crop",
    duration: "7 soat",
    lessons: 38,
    students: 2400,
    rating: 4.9,
    category: "Marketing",
    level: "Boshlang'ich",
    color: "#14B8A6",
  },
  {
    id: 6,
    title: "JavaScript Fundamentals",
    instructor: "Behzod Akbarov",
    image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&h=450&fit=crop",
    duration: "12 soat",
    lessons: 55,
    students: 1900,
    rating: 4.8,
    category: "Dasturlash",
    level: "O'rta",
    color: "#F59E0B",
  },
];

export function FreeCourses() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [hoveredCourse, setHoveredCourse] = useState<number | null>(null);

  return (
    <section id="free-courses" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #0B0F2F 0%, #1a1f4f 50%, #0B0F2F 100%)",
          }}
        />
        {/* Animated Gradient Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 left-20 w-96 h-96 rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)",
          }}
        />
      </div>

      <div ref={ref} className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl border border-[#22c55e]/30">
              <CheckCircle className="text-[#22c55e]" size={20} />
              <span className="text-[#22c55e] font-semibold">
                100% BEPUL KURSLAR
              </span>
            </div>
          </motion.div>

          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Bepul Premium Kurslar
          </h2>
          <p className="text-[#F1F5F9]/70 text-lg max-w-2xl mx-auto">
            Professional o'qituvchilardan bepul o'rganing va rasmiy sertifikat oling.
            Hech qanday to'lov talab qilinmaydi!
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onHoverStart={() => setHoveredCourse(course.id)}
              onHoverEnd={() => setHoveredCourse(null)}
              className="group relative cursor-pointer"
            >
              {/* Card */}
              <div
                className="relative rounded-2xl backdrop-blur-xl border transition-all duration-300 overflow-hidden"
                style={{
                  background:
                    hoveredCourse === course.id
                      ? "rgba(75, 0, 130, 0.2)"
                      : "rgba(31, 31, 58, 0.5)",
                  borderColor:
                    hoveredCourse === course.id
                      ? "#FFD700"
                      : "rgba(255, 215, 0, 0.1)",
                  boxShadow:
                    hoveredCourse === course.id
                      ? "0 10px 40px rgba(75, 0, 130, 0.4)"
                      : "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
                }}
              >
                {/* Image */}
                <div className="relative h-32 md:h-48 overflow-hidden rounded-t-2xl">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-32 md:h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Overlay with Play Button */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F2F] via-transparent to-transparent opacity-80" />

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-xl"
                      style={{
                        background: "rgba(212, 175, 55, 0.9)",
                        boxShadow: "0 0 30px rgba(212, 175, 55, 0.5)",
                      }}
                    >
                      <Play className="text-[#0B0F2F] ml-1" size={28} fill="#0B0F2F" />
                    </div>
                  </motion.div>

                  {/* Free Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <div
                      className="px-3 py-1 rounded-full text-xs font-bold backdrop-blur-xl"
                      style={{
                        background: "#22c55e",
                        color: "#ffffff",
                        boxShadow: "0 0 20px rgba(34, 197, 94, 0.5)",
                      }}
                    >
                      BEPUL
                    </div>
                  </div>

                  {/* Level Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <div
                      className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xl border"
                      style={{
                        background: "rgba(15, 23, 42, 0.8)",
                        borderColor: course.color,
                        color: course.color,
                      }}
                    >
                      {course.level}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-3 md:p-6">
                  {/* Category */}
                  <div className="mb-2">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: course.color }}
                    >
                      {course.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm md:text-xl font-bold text-[#F1F5F9] mb-1 md:mb-2 line-clamp-2">
                    {course.title}
                  </h3>

                  {/* Instructor */}
                  <p className="text-[#F1F5F9]/60 text-sm mb-4">
                    {course.instructor}
                  </p>

                  {/* Stats - Hidden on Small Mobile */}
                  <div className="hidden sm:grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Clock className="text-[#7C3AED]" size={16} />
                      <span className="text-[#F1F5F9]/70 text-sm">
                        {course.duration}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <BookOpen className="text-[#D4AF37]" size={16} />
                      <span className="text-[#F1F5F9]/70 text-sm">
                        {course.lessons} dars
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Users className="text-[#7C3AED]" size={16} />
                      <span className="text-[#F1F5F9]/70 text-sm">
                        {course.students.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Star className="text-[#D4AF37]" size={16} fill="#D4AF37" />
                      <span className="text-[#F1F5F9]/70 text-sm">
                        {course.rating}
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <motion.a
                    href="https://www.hogwords.uz/auth/register"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-2 md:py-3 rounded-xl font-bold text-xs md:text-base transition-all duration-300 flex items-center justify-center gap-2"
                    style={{
                      background: "linear-gradient(135deg, #FFD700 0%, #F4E5A1 100%)",
                      color: "#0F0F1A",
                      boxShadow: "0 4px 15px rgba(255, 215, 0, 0.3)",
                    }}
                  >
                    <Play size={14} className="md:w-[18px] md:h-[18px]" />
                    <span>Kirish</span>
                  </motion.a>

                  {/* Certificate Note */}
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <Award className="text-[#22c55e]" size={14} />
                    <span className="text-[#22c55e] text-xs font-medium">
                      Sertifikat beriladi
                    </span>
                  </div>
                </div>

                {/* Hover Glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    border: "2px solid #D4AF37",
                    boxShadow: "0 0 30px rgba(212, 175, 55, 0.5)",
                  }}
                />
              </div>

              {/* Background Glow */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.3 }}
                className="absolute -inset-2 rounded-2xl blur-xl -z-10"
                style={{
                  background: `linear-gradient(135deg, ${course.color} 0%, #D4AF37 100%)`,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 max-w-4xl mx-auto p-8 rounded-2xl backdrop-blur-xl border border-[#D4AF37]/30 text-center"
          style={{
            background: "rgba(212, 175, 55, 0.1)",
          }}
        >
          <h3 className="text-2xl font-bold text-[#D4AF37] mb-3">
            📚 Hamma kurslar bepul!
          </h3>
          <p className="text-[#F1F5F9]/80 mb-6">
            HOGWARTS platformasida 100+ professional kurslar bepul taqdim etiladi.
            Kurslarni tugatganingizda rasmiy sertifikat olasiz. Hoziroq ro'yxatdan o'ting!
          </p>
          <motion.a
            href="https://www.hogwords.uz/auth/register"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl font-semibold text-lg inline-flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #22c55e 0%, #10b981 100%)",
              color: "#ffffff",
              boxShadow: "0 0 30px rgba(34, 197, 94, 0.4)",
            }}
          >
            Bepul Ro'yxatdan O'tish
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
