import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import {
  Calculator,
  Atom,
  Languages,
  Globe,
  FlaskConical,
  BookText,
  Brain,
  Lightbulb,
  Code2,
  Database,
  Palette,
  BarChart3,
  Smartphone,
  Shield,
  Cpu,
  LineChart,
} from "lucide-react";

const subjects = [
  // Academic Subjects
  {
    name: "Matematika",
    icon: Calculator,
    color: "#D4AF37",
    category: "academic",
    activeOlympics: 156,
    totalTests: 2500,
    description: "Algebra, Geometriya, Analiz",
  },
  {
    name: "Fizika",
    icon: Atom,
    color: "#7C3AED",
    category: "academic",
    activeOlympics: 98,
    totalTests: 1800,
    description: "Mexanika, Optika, Elektrodinamika",
  },
  {
    name: "Ona tili",
    icon: Languages,
    color: "#D4AF37",
    category: "academic",
    activeOlympics: 142,
    totalTests: 2200,
    description: "Grammatika, Adabiyot, Imlo",
  },
  {
    name: "Ingliz tili",
    icon: Globe,
    color: "#7C3AED",
    category: "academic",
    activeOlympics: 187,
    totalTests: 3100,
    description: "Grammar, Vocabulary, Reading",
  },
  {
    name: "Kimyo",
    icon: FlaskConical,
    color: "#D4AF37",
    category: "academic",
    activeOlympics: 76,
    totalTests: 1500,
    description: "Organik, Noorganik, Analitik",
  },
  {
    name: "Biologiya",
    icon: BookText,
    color: "#7C3AED",
    category: "academic",
    activeOlympics: 89,
    totalTests: 1650,
    description: "Botanika, Zoologiya, Genetika",
  },
  {
    name: "Mantiq",
    icon: Brain,
    color: "#D4AF37",
    category: "academic",
    activeOlympics: 124,
    totalTests: 1900,
    description: "Logika, Tahlil, Problem Solving",
  },
  {
    name: "IQ Test",
    icon: Lightbulb,
    color: "#7C3AED",
    category: "academic",
    activeOlympics: 203,
    totalTests: 2800,
    description: "Umumiy bilim va aqliy qobiliyat",
  },
  // Programming & Tech Courses
  {
    name: "Python",
    icon: Code2,
    color: "#3B82F6",
    category: "programming",
    activeOlympics: 245,
    totalTests: 3500,
    description: "Backend, Data Science, Automation",
  },
  {
    name: "JavaScript",
    icon: Code2,
    color: "#F59E0B",
    category: "programming",
    activeOlympics: 312,
    totalTests: 4200,
    description: "Frontend, React, Node.js",
  },
  {
    name: "Web Development",
    icon: Globe,
    color: "#10B981",
    category: "programming",
    activeOlympics: 198,
    totalTests: 2900,
    description: "HTML, CSS, Responsive Design",
  },
  {
    name: "Mobile Development",
    icon: Smartphone,
    color: "#8B5CF6",
    category: "programming",
    activeOlympics: 156,
    totalTests: 2100,
    description: "React Native, Flutter, iOS/Android",
  },
  {
    name: "Database",
    icon: Database,
    color: "#EF4444",
    category: "programming",
    activeOlympics: 132,
    totalTests: 1800,
    description: "SQL, MongoDB, PostgreSQL",
  },
  {
    name: "Cybersecurity",
    icon: Shield,
    color: "#DC2626",
    category: "programming",
    activeOlympics: 87,
    totalTests: 1400,
    description: "Network Security, Ethical Hacking",
  },
  {
    name: "AI & Machine Learning",
    icon: Cpu,
    color: "#06B6D4",
    category: "programming",
    activeOlympics: 165,
    totalTests: 2200,
    description: "Neural Networks, Deep Learning",
  },
  {
    name: "Data Analytics",
    icon: LineChart,
    color: "#F97316",
    category: "programming",
    activeOlympics: 143,
    totalTests: 1900,
    description: "Excel, Power BI, Tableau",
  },
  {
    name: "UI/UX Design",
    icon: Palette,
    color: "#EC4899",
    category: "design",
    activeOlympics: 178,
    totalTests: 2300,
    description: "Figma, Adobe XD, User Research",
  },
  {
    name: "Digital Marketing",
    icon: BarChart3,
    color: "#14B8A6",
    category: "business",
    activeOlympics: 201,
    totalTests: 2600,
    description: "SEO, SMM, Google Ads",
  },
];

export function SubjectGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedSubject, setSelectedSubject] = useState<number | null>(null);

  return (
    <section id="subjects" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #1a1f4f 0%, #0B0F2F 100%)",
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
            Fanlar va Kurslar
          </h2>
          <p className="text-[#F1F5F9]/70 text-lg">
            Maktab fanlari, dasturlash kurslari, dizayn va biznes yo'nalishlari
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map((subject, index) => {
            const Icon = subject.icon;
            const isSelected = selectedSubject === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                onClick={() => setSelectedSubject(isSelected ? null : index)}
                className="cursor-pointer relative group"
              >
                {/* Card */}
                <div
                  className="relative rounded-2xl p-6 backdrop-blur-xl border overflow-hidden transition-all duration-300"
                  style={{
                    background: isSelected
                      ? `${subject.color}20`
                      : "rgba(15, 23, 42, 0.5)",
                    borderColor: isSelected ? subject.color : "rgba(212, 175, 55, 0.2)",
                    boxShadow: isSelected
                      ? `0 0 40px ${subject.color}40`
                      : "0 8px 32px 0 rgba(212, 175, 55, 0.1)",
                  }}
                >
                  {/* Icon */}
                  <motion.div
                    animate={{
                      rotate: isSelected ? 5 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="mb-4"
                  >
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${subject.color} 0%, ${subject.color}dd 100%)`,
                        boxShadow: `0 4px 20px ${subject.color}40`,
                      }}
                    >
                      <Icon className="text-white" size={28} />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <h3
                    className="text-xl font-bold mb-2"
                    style={{ color: subject.color }}
                  >
                    {subject.name}
                  </h3>
                  <p className="text-[#F1F5F9]/60 text-sm mb-4">
                    {subject.description}
                  </p>

                  {/* Stats */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#F1F5F9]/50">Olimpiadalar:</span>
                      <motion.span
                        key={isSelected ? "selected" : "not-selected"}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-[#D4AF37] font-semibold"
                      >
                        {subject.activeOlympics}
                      </motion.span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#F1F5F9]/50">Testlar:</span>
                      <motion.span
                        key={isSelected ? "selected-tests" : "not-selected-tests"}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-[#7C3AED] font-semibold"
                      >
                        {subject.totalTests}
                      </motion.span>
                    </div>
                  </div>

                  {/* Hover Border Glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      border: `2px solid ${subject.color}`,
                      boxShadow: `0 0 20px ${subject.color}60`,
                    }}
                  />
                </div>

                {/* Background Glow */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.3 }}
                  className="absolute -inset-2 rounded-2xl blur-xl -z-10"
                  style={{
                    background: `linear-gradient(135deg, ${subject.color} 0%, transparent 100%)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}