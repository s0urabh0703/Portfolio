
import { motion, useReducedMotion } from "framer-motion";
import {
  GraduationCap,
  School,
  CalendarDays,
  Award,
  MapPin,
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
    theme: "cyan",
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
    theme: "indigo",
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
    theme: "purple",
  },
];

const themes = {
  cyan: {
    text: "text-cyan-400",
    border: "border-cyan-500/25",
    hover: "hover:border-cyan-500/50",
    background: "bg-cyan-500/10",
    glow: "shadow-cyan-500/20",
    gradient: "from-cyan-500/10",
    line: "from-cyan-400/70",
  },
  indigo: {
    text: "text-indigo-400",
    border: "border-indigo-500/20",
    hover: "hover:border-indigo-500/40",
    background: "bg-indigo-500/10",
    glow: "shadow-indigo-500/20",
    gradient: "from-indigo-500/10",
    line: "from-indigo-400/70",
  },
  purple: {
    text: "text-purple-400",
    border: "border-purple-500/20",
    hover: "hover:border-purple-500/40",
    background: "bg-purple-500/10",
    glow: "shadow-purple-500/20",
    gradient: "from-purple-500/10",
    line: "from-purple-400/70",
  },
};

export default function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
    >

      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-0 w-64 h-64
        bg-cyan-500/[0.04] rounded-full blur-[100px]
        pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-72 h-72
        bg-purple-500/[0.04] rounded-full blur-[120px]
        pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >

          <div className="inline-flex items-center justify-center
            gap-2 text-cyan-400 font-mono text-xs uppercase
            tracking-wider mb-3">

            <GraduationCap className="w-4 h-4 shrink-0" />

            <span>Academic Background</span>

          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl
            font-extrabold text-white tracking-tight">

            Education{" "}

            <span className="bg-gradient-to-r from-cyan-400
              to-emerald-400 bg-clip-text text-transparent">

              Journey

            </span>

          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-400
            max-w-lg mx-auto leading-relaxed">

            My academic journey and educational milestones.

          </p>

          {/* Decorative Heading Line */}
          <div className="w-16 h-[2px] mx-auto mt-5
            bg-gradient-to-r from-transparent via-cyan-400
            to-transparent" />

        </motion.div>

        {/* Academic Timeline */}
        <div className="relative">

          {/* Gradient Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute left-[15px] sm:left-[19px]
            lg:left-1/2 lg:-translate-x-1/2 top-5 bottom-5
            w-[2px] bg-gradient-to-b from-cyan-500/70
            via-indigo-500/50 to-purple-500/20"
          />

          <div className="space-y-6 sm:space-y-8 lg:space-y-10">

            {educationData.map((item, index) => {
              const Icon = item.icon;
              const theme = themes[item.theme];

              return (
                <motion.div
                  key={item.type}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 30 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.55,
                    delay: reduceMotion ? 0 : index * 0.12,
                  }}
                  className={`relative flex items-start
                    pl-11 sm:pl-14 lg:pl-0 min-w-0 ${
                    index % 2 === 0
                      ? "lg:justify-start"
                      : "lg:justify-end"
                  }`}
                >

                  {/* Timeline Marker */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-0 lg:left-1/2
                      lg:-translate-x-1/2 top-4 z-10
                      w-8 h-8 sm:w-10 sm:h-10
                      rounded-full bg-[#11131c] border
                      flex items-center justify-center
                      shadow-lg ${theme.border} ${theme.glow}`}
                  >

                    <Icon
                      className={`w-4 h-4 sm:w-5 sm:h-5
                        ${theme.text}`}
                    />

                  </div>

                  {/* Timeline Connector */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block absolute top-9
                      h-px w-[6%] bg-gradient-to-r
                      ${theme.line} to-transparent ${
                        index % 2 === 0
                          ? "right-1/2 rotate-180"
                          : "left-1/2"
                      }`}
                  />

                  {/* Education Card */}
                  <article
                    className={`relative group w-full lg:w-[44%]
                      min-w-0 overflow-hidden rounded-2xl
                      p-4 sm:p-6 bg-[#11131c]
                      border ${theme.border} ${theme.hover}
                      shadow-xl shadow-black/20
                      transition-all duration-300
                      motion-safe:lg:hover:-translate-y-1`}
                  >

                    {/* Subtle Card Gradient */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 bg-gradient-to-br
                        ${theme.gradient} via-transparent
                        to-transparent pointer-events-none`}
                    />

                    {/* Top Accent Line */}
                    <div
                      aria-hidden="true"
                      className={`absolute top-0 left-5 right-5
                        h-px bg-gradient-to-r
                        ${theme.line} to-transparent`}
                    />

                    <div className="relative z-10">

                      {/* Academic Level & Status */}
                      <div className="flex flex-wrap items-center
                        justify-between gap-2 mb-3">

                        <span
                          className={`text-[10px] sm:text-xs
                            font-mono font-semibold uppercase
                            tracking-wider ${theme.text}`}
                        >

                          {item.type}

                        </span>

                        {item.current && (
                          <span className="inline-flex items-center
                            gap-1.5 shrink-0 px-2.5 py-1
                            rounded-full bg-emerald-500/10
                            border border-emerald-500/20
                            text-emerald-400 text-[10px]
                            font-mono font-medium">

                            <span className="relative flex w-1.5 h-1.5">

                              <span className="absolute inline-flex
                                w-full h-full rounded-full
                                bg-emerald-400 opacity-75
                                motion-safe:animate-ping" />

                              <span className="relative inline-flex
                                w-1.5 h-1.5 rounded-full
                                bg-emerald-400" />

                            </span>

                            Ongoing

                          </span>
                        )}

                      </div>

                      {/* Institution */}
                      <h3 className="text-lg sm:text-xl
                        font-bold text-white tracking-tight
                        leading-snug break-words">

                        {item.institution}

                      </h3>

                      {/* Location */}
                      <div className="flex items-start gap-1.5
                        text-xs sm:text-sm text-slate-400 mt-2">

                        <MapPin
                          className={`w-3.5 h-3.5 mt-0.5
                            shrink-0 ${theme.text}`}
                        />

                        <span className="min-w-0 break-words">
                          {item.location}
                        </span>

                      </div>

                      {/* Course Information */}
                      <div className="mt-4">

                        <p className="text-sm sm:text-base
                          font-medium text-slate-200
                          leading-relaxed">

                          {item.course}

                        </p>

                        {item.specialization && (
                          <p className="text-xs sm:text-sm
                            text-slate-400 mt-1 leading-relaxed
                            break-words">

                            {item.specialization}

                          </p>
                        )}

                      </div>

                      {/* Academic Duration */}
                      <div className="mt-4">

                        <span className="inline-flex items-center
                          gap-2 px-2.5 py-1.5 rounded-lg
                          bg-white/[0.03] border border-white/[0.06]
                          text-xs font-mono text-slate-300">

                          <CalendarDays
                            className={`w-3.5 h-3.5
                              shrink-0 ${theme.text}`}
                          />

                          {item.duration}

                        </span>

                      </div>

                      {/* Academic Result */}
                      <div className="mt-5 pt-4 border-t
                        border-white/[0.07] flex items-center
                        justify-between gap-3">

                        <div className="min-w-0">

                          <p className="text-[10px] sm:text-xs
                            font-mono text-slate-400">

                            {item.resultLabel}

                          </p>

                          <p
                            className={`text-2xl sm:text-3xl
                              font-extrabold tracking-tight
                              tabular-nums mt-1 ${theme.text}`}
                          >

                            {item.result}

                          </p>

                        </div>

                        {/* Achievement Icon */}
                        <div
                          aria-hidden="true"
                          className={`shrink-0 w-10 h-10
                            sm:w-12 sm:h-12 rounded-xl
                            flex items-center justify-center
                            border ${theme.border}
                            ${theme.background}
                            transition-transform duration-300
                            motion-safe:lg:group-hover:scale-110`}
                        >

                          <Award
                            className={`w-5 h-5 sm:w-6 sm:h-6
                              ${theme.text}`}
                          />

                        </div>

                      </div>

                    </div>

                  </article>

                </motion.div>
              );
            })}

          </div>

        </div>

        {/* Timeline End Marker */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="flex items-center justify-center
            gap-3 mt-10 sm:mt-12"
        >

          <span className="w-8 sm:w-16 h-px
            bg-gradient-to-r from-transparent
            to-cyan-500/30" />

          <GraduationCap className="w-4 h-4 text-cyan-400/60" />

          <span className="text-[10px] sm:text-xs
            font-mono text-slate-500 tracking-wider">

            Always Learning. Always Growing.

          </span>

          <span className="w-8 sm:w-16 h-px
            bg-gradient-to-l from-transparent
            to-cyan-500/30" />

        </motion.div>

      </div>

    </section>
  );
}
