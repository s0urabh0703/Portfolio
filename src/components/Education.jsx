import { motion } from "framer-motion";
import {
  GraduationCap,
  School,
  CalendarDays,
  Award,
} from "lucide-react";

const educationData = [
  {
    type: "University",
    icon: GraduationCap,
    institution: "Amity University",
    location: "Gwalior, Madhya Pradesh",
    course: "Bachelor of Technology",
    specialization: "Computer Science and Engineering (Data Science)",
    duration: "2023 – 2027",
    result: "7.36 / 10",
    resultLabel: "Current CGPA",
    current: true,
  },
  {
    type: "Senior Secondary",
    icon: School,
    institution: "D.A.V. Public School",
    location: "Gevra, Chhattisgarh",
    course: "CBSE – Class XII",
    duration: "2022",
    result: "77%",
    resultLabel: "Percentage",
  },
  {
    type: "Secondary",
    icon: School,
    institution: "D.A.V. Public School",
    location: "Gevra, Chhattisgarh",
    course: "CBSE – Class X",
    duration: "2020",
    result: "83.4%",
    resultLabel: "Percentage",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-500 font-semibold mb-3">
            My Academic Background
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Education <span className="text-cyan-500">Journey</span>
          </h2>

          <p className="mt-4 text-gray-500 dark:text-gray-400">
            My academic journey and educational milestones.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          <div className="absolute left-5 md:left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500" />

          <div className="space-y-10">
            {educationData.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className={`relative flex items-start pl-14 md:pl-0 ${
                    index % 2 === 0
                      ? "md:justify-start"
                      : "md:justify-end"
                  }`}
                >
                  {/* Timeline Icon */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10 w-10 h-10 rounded-full bg-cyan-500 text-white flex items-center justify-center shadow-lg shadow-cyan-500/30">
                    <Icon size={20} />
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ y: -6, scale: 1.01 }}
                    transition={{ duration: 0.25 }}
                    className="w-full md:w-[45%] rounded-2xl p-6 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-lg hover:shadow-cyan-500/10 transition-shadow duration-300"
                  >
                    <div className="flex justify-between items-start gap-3 mb-4">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-cyan-500">
                          {item.type}
                        </span>

                        <h3 className="text-xl font-bold mt-2">
                          {item.institution}
                        </h3>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {item.location}
                        </p>
                      </div>

                      {item.current && (
                        <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          Ongoing
                        </span>
                      )}
                    </div>

                    <p className="font-medium text-gray-800 dark:text-gray-200">
                      {item.course}
                    </p>

                    {item.specialization && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {item.specialization}
                      </p>
                    )}

                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-4">
                      <CalendarDays size={16} />
                      {item.duration}
                    </div>

                    <div className="mt-5 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {item.resultLabel}
                        </p>

                        <p className="text-2xl font-bold text-cyan-500 mt-1">
                          {item.result}
                        </p>
                      </div>

                      <Award size={28} className="text-cyan-500 opacity-80" />
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}