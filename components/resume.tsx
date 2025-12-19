"use client"

import { motion } from "framer-motion"
import { FaBriefcase, FaGraduationCap, FaCode, FaRocket } from "react-icons/fa"

export default function Resume() {
  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "Techsunset (Remote)",
      date: "March 2022 - Present",
      location: "India",
      responsibilities: [
        "Architecting high-performance e-commerce solutions for industry leaders like FlowerAura, focusing on scalability and high availability.",
        "Engineering internal 3D visualization ecosystems using React and Three.js for Livspace, improving design-to-production efficiency.",
        "Developing distributed backend systems with Node.js and MongoDB to handle millions of concurrent user sessions.",
        "Directing cloud infrastructure on AWS, implementing CI/CD pipelines and automated zero-downtime scaling strategies."
      ],
      impact: "Architected a frontend optimization strategy that reduced page load speeds by 40% and directly increased mobile conversion rates by 15%.",
      tags: ["Scale", "Architecture", "AWS"]
    },
    
  ]

  const skills = {
    "Frontend": ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux", "Three.js"],
    "Backend": ["Node.js", "Express.js", "NestJS", "MongoDB", "PostgreSQL", "Redis", "REST/GraphQL"],
    "DevOps & Infra": ["AWS (EC2, S3, RDS)", "Docker", "Kubernetes", "CI/CD", "Vercel", "Linux"]
  }

  return (
    <section id="resume" className="relative py-16 sm:py-24 px-4 sm:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-20"
        >
          <span className="text-primary font-mono text-xs sm:text-sm tracking-widest uppercase">My Background</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 text-glow">Experience & Impact</h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Focusing on building resilient, scalable, and performance-driven solutions for real-world production environments.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 sm:gap-16">
          {/* Experience Timeline */}
          <div className="lg:col-span-12">
            <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-3 mb-8 sm:mb-12 text-white">
              <FaBriefcase className="text-primary" /> Professional Experience
            </h3>

            <div className="relative border-l-2 border-primary/20 ml-2 sm:ml-4 space-y-12 sm:space-y-16 pl-6 sm:pl-8">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative"
                >
                  <span className="absolute -left-[35px] sm:-left-[45px] top-1 w-5 h-5 sm:w-6 h-6 rounded-full bg-primary border-4 border-background flex items-center justify-center">
                    <div className="w-1 h-1 bg-white rounded-full" />
                  </span>

                  <div className="glass-card p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-white/5 hover:border-primary/20 transition-all group relative overflow-hidden">
                    {/* Background glow for card */}
                    <div className="absolute -right-20 -top-20 w-40 h-40 bg-primary/5 blur-3xl rounded-full" />

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-1">
                          <h4 className="text-xl sm:text-2xl font-bold text-white group-hover:text-primary transition-colors">{exp.title}</h4>
                          <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[8px] sm:text-[10px] text-slate-400 font-mono tracking-tighter uppercase whitespace-nowrap">Production Grade</span>
                        </div>
                        <p className="text-primary/80 font-medium text-sm sm:text-base">{exp.company}</p>
                      </div>
                      <div className="sm:text-right">
                        <p className="text-white font-mono text-xs sm:text-sm">{exp.date}</p>
                        <p className="text-slate-500 text-[10px] sm:text-xs mt-1">{exp.location}</p>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {exp.responsibilities.map((res, j) => (
                        <li key={j} className="flex gap-3 text-slate-300 text-sm md:text-base leading-relaxed">
                          <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="bg-primary/5 border border-primary/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 flex items-start gap-4 relative overflow-hidden group/impact">
                      <div className="absolute inset-0 bg-primary/5 translate-x-[-100%] group-hover/impact:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                      <FaRocket className="text-primary mt-1 flex-shrink-0 relative z-10" />
                      <div className="relative z-10">
                        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1 sm:mb-2">Key Impact</p>
                        <p className="text-sm md:text-base text-white font-medium italic">&quot;{exp.impact}&quot;</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education & Skills (Split lower down or side) */}
          <div className="lg:col-span-12 grid md:grid-cols-2 gap-8 sm:gap-12 mt-8 sm:mt-12">
            {/* Education */}
            <div>
              <h3 className="text-xl sm:text-2xl font-bold flex items-center gap-3 mb-6 sm:mb-8 text-white">
                <FaGraduationCap className="text-primary" /> Education
              </h3>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-white/5"
              >
                <h4 className="text-lg sm:text-xl font-bold text-white">B.Tech in Computer Science</h4>
                <p className="text-primary/80 text-sm sm:text-base">Quantum University</p>
                <p className="text-slate-500 text-xs sm:text-sm mt-1">2019 - 2023</p>
                <p className="mt-4 text-slate-400 text-xs sm:text-sm italic">Focus: Object-Oriented Programming, Data Structures, and Cloud Computing.</p>
              </motion.div>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-2xl font-bold flex items-center gap-3 mb-8 text-white">
                <FaCode className="text-primary" /> Technical Expertise
              </h3>
              <div className="space-y-6">
                {Object.entries(skills).map(([category, items], i) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">{category}</p>
                    <div className="flex flex-wrap gap-2">
                      {items.map(skill => (
                        <span key={skill} className="px-3 py-1.5 rounded-lg bg-secondary/30 border border-white/5 text-xs md:text-sm text-slate-300 hover:text-primary hover:border-primary/30 transition-all cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
