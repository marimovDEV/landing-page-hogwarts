import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import {
  Star,
  Users,
  Award,
  TrendingUp,
  CheckCircle,
  Clock,
  BookOpen,
  Video,
} from "lucide-react";

const teachers = [
  {
    id: 1,
    name: "Aziza Karimova",
    specialty: "Python & Data Science",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 342,
    students: 1250,
    price: 150000,
    coursesCount: 12,
    verified: true,
    experience: "8+ yil tajriba",
    skills: ["Python", "Machine Learning", "Data Analysis"],
    description: "Google'da ishlagan, 5+ yillik mentorlik tajribasi",
  },
  {
    id: 2,
    name: "Jasur Rasulov",
    specialty: "Frontend Development",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 289,
    students: 980,
    price: 120000,
    coursesCount: 8,
    verified: true,
    experience: "6+ yil tajriba",
    skills: ["React", "Next.js", "TypeScript"],
    description: "Tech startup'da Senior Developer",
  },
  {
    id: 3,
    name: "Malika Turgunova",
    specialty: "UI/UX Design",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    rating: 5.0,
    reviews: 421,
    students: 1450,
    price: 180000,
    coursesCount: 15,
    verified: true,
    experience: "10+ yil tajriba",
    skills: ["Figma", "Adobe XD", "User Research"],
    description: "Fortune 500 kompaniyalarda Lead Designer",
  },
  {
    id: 4,
    name: "Sardor Abdullayev",
    specialty: "Mobile Development",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 198,
    students: 750,
    price: 140000,
    coursesCount: 10,
    verified: true,
    experience: "7+ yil tajriba",
    skills: ["React Native", "Flutter", "iOS/Android"],
    description: "20+ mobil ilovalar ishlab chiqqan",
  },
  {
    id: 5,
    name: "Nilufar Rahimova",
    specialty: "Digital Marketing",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 365,
    students: 1100,
    price: 100000,
    coursesCount: 18,
    verified: true,
    experience: "9+ yil tajriba",
    skills: ["SEO", "SMM", "Google Ads"],
    description: "Marketing agentlik asoschiasi",
  },
  {
    id: 6,
    name: "Behzod Akbarov",
    specialty: "Backend & DevOps",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 276,
    students: 890,
    price: 160000,
    coursesCount: 11,
    verified: true,
    experience: "8+ yil tajriba",
    skills: ["Node.js", "Docker", "AWS"],
    description: "Senior DevOps Engineer, cloud specialist",
  },
];

const categories = [
  "Barchasi",
  "Dasturlash",
  "Dizayn",
  "Marketing",
  "Mobile",
  "Data Science",
];

export function TeacherMarketplace() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [hoveredTeacher, setHoveredTeacher] = useState<number | null>(null);

  return (
    <section id="marketplace" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #0B0F2F 0%, #1a1f4f 100%)",
          }}
        />
        {/* Animated Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 -right-40 w-96 h-96 rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, #D4AF37 0%, transparent 70%)",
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
            <div className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl border border-[#D4AF37]/30">
              <Award className="text-[#D4AF37]" size={20} />
              <span className="text-[#D4AF37] font-semibold">
                Premium O'qituvchilar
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
            O'qituvchilar Marketplace
          </h2>
          <p className="text-[#F1F5F9]/70 text-lg max-w-2xl mx-auto">
            Professional tajribaga ega o'qituvchilardan to'g'ridan-to'g'ri o'rganing. 
            Har bir o'qituvchi tasdiqlangan va yuqori reytingga ega.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className="px-6 py-2 rounded-full font-medium transition-all duration-300"
              style={{
                background:
                  selectedCategory === category
                    ? "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)"
                    : "rgba(15, 23, 42, 0.5)",
                color: selectedCategory === category ? "#0B0F2F" : "#F1F5F9",
                border:
                  selectedCategory === category
                    ? "2px solid transparent"
                    : "2px solid rgba(212, 175, 55, 0.2)",
                boxShadow:
                  selectedCategory === category
                    ? "0 0 20px rgba(212, 175, 55, 0.4)"
                    : "none",
              }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachers.map((teacher, index) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onHoverStart={() => setHoveredTeacher(teacher.id)}
              onHoverEnd={() => setHoveredTeacher(null)}
              className="group relative cursor-pointer"
            >
              {/* Card */}
              <div
                className="relative rounded-2xl p-6 backdrop-blur-xl border transition-all duration-300 overflow-hidden"
                style={{
                  background:
                    hoveredTeacher === teacher.id
                      ? "rgba(212, 175, 55, 0.1)"
                      : "rgba(15, 23, 42, 0.5)",
                  borderColor:
                    hoveredTeacher === teacher.id
                      ? "#D4AF37"
                      : "rgba(212, 175, 55, 0.2)",
                  boxShadow:
                    hoveredTeacher === teacher.id
                      ? "0 0 40px rgba(212, 175, 55, 0.3)"
                      : "0 8px 32px 0 rgba(212, 175, 55, 0.1)",
                }}
              >
                {/* Verified Badge */}
                {teacher.verified && (
                  <div className="absolute top-4 right-4 z-10">
                    <motion.div
                      animate={{
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      <CheckCircle className="text-[#D4AF37]" size={24} />
                    </motion.div>
                  </div>
                )}

                {/* Avatar */}
                <div className="relative mb-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-[#D4AF37]/30"
                    style={{
                      boxShadow: "0 0 30px rgba(212, 175, 55, 0.3)",
                    }}
                  >
                    <img
                      src={teacher.avatar}
                      alt={teacher.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Experience Badge */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                    <div
                      className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xl border border-[#7C3AED]/30"
                      style={{
                        background: "rgba(124, 58, 237, 0.2)",
                        color: "#7C3AED",
                      }}
                    >
                      {teacher.experience}
                    </div>
                  </div>
                </div>

                {/* Name & Specialty */}
                <div className="text-center mb-4 mt-4">
                  <h3 className="text-xl font-bold text-[#D4AF37] mb-1">
                    {teacher.name}
                  </h3>
                  <p className="text-[#F1F5F9]/70 text-sm">
                    {teacher.specialty}
                  </p>
                  <p className="text-[#F1F5F9]/50 text-xs mt-1">
                    {teacher.description}
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Star className="text-[#D4AF37]" size={16} fill="#D4AF37" />
                      <span className="text-[#D4AF37] font-bold text-sm">
                        {teacher.rating}
                      </span>
                    </div>
                    <p className="text-[#F1F5F9]/50 text-xs">
                      {teacher.reviews} sharh
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Users className="text-[#7C3AED]" size={16} />
                      <span className="text-[#7C3AED] font-bold text-sm">
                        {teacher.students}
                      </span>
                    </div>
                    <p className="text-[#F1F5F9]/50 text-xs">talaba</p>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <BookOpen className="text-[#D4AF37]" size={16} />
                      <span className="text-[#D4AF37] font-bold text-sm">
                        {teacher.coursesCount}
                      </span>
                    </div>
                    <p className="text-[#F1F5F9]/50 text-xs">kurs</p>
                  </div>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {teacher.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-medium backdrop-blur-xl border border-[#D4AF37]/20"
                      style={{
                        background: "rgba(212, 175, 55, 0.1)",
                        color: "#D4AF37",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-[#D4AF37]/20">
                  <div>
                    <p className="text-[#F1F5F9]/50 text-xs">Narx:</p>
                    <p className="text-[#D4AF37] font-bold text-lg">
                      {teacher.price.toLocaleString()} so'm
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300"
                    style={{
                      background: "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 100%)",
                      color: "#0B0F2F",
                      boxShadow: "0 4px 15px rgba(212, 175, 55, 0.3)",
                    }}
                  >
                    Ko'rish
                  </motion.button>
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
                  background: "linear-gradient(135deg, #D4AF37 0%, #7C3AED 100%)",
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 40px rgba(212, 175, 55, 0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl font-semibold text-lg"
            style={{
              background: "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)",
              color: "#F1F5F9",
            }}
          >
            O'qituvchi Sifatida Ro'yxatdan O'tish
          </motion.button>
          <p className="text-[#F1F5F9]/60 text-sm mt-4">
            O'z bilimingizni ulashing va qo'shimcha daromad oling
          </p>
        </motion.div>
      </div>
    </section>
  );
}
