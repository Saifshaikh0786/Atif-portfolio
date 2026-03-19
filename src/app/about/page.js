"use client";

import { motion } from "framer-motion";
import { FaGraduationCap, FaCertificate, FaTrophy, FaBriefcase, FaCodeBranch } from "react-icons/fa";

export default function About() {
  const education = [
    {
      degree: "Bachelor of Technology - Computer Science and Engineering",
      institution: "Lovely Professional University Punjab, India",
      score: "CGPA: 7.96",
      duration: "Since August 2023",
      description: "Focusing on core computer science subjects including Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, and Operating Systems. Actively participating in hackathons and competitive programming events while maintaining a strong academic record."
    },
    {
      degree: "Intermediate Code/Science",
      institution: "G.N National Public School Gorakhpur, Uttar Pradesh",
      score: "Percentage: 88%",
      duration: "April 2020 - March 2021",
      description: "Completed higher secondary education with a strong emphasis on physics, mathematics, and computer sciences, establishing a solid analytical foundation for engineering degrees."
    },
    {
      degree: "Matriculation",
      institution: "R.B.T Vidyalaya Deoria, Uttar Pradesh",
      score: "Percentage: 93.4%",
      duration: "April 2018 - March 2019",
      description: "Graduated with top honors, demonstrating a continuous commitment to academic excellence from an early stage."
    },
  ];

  const certificates = [
    { name: "Cloud Computing", date: "Nov' 2025", issuer: "Industry Leading Provider", description: "Comprehensive study of cloud architectures, deployment strategies, and integrating stateless web services on modern cloud infrastructure." },
    { name: "Full Stack with Django and AI agents", date: "Sep' 2025", issuer: "Specialized Tech Academy", description: "In-depth specialization into building scalable web applications using Python & Django and connecting them dynamically with cutting-edge Large Language Models." },
    { name: "The bits and bytes of computer networking", date: "Aug' 2024", issuer: "Google", description: "Gained core foundational knowledge on internet protocols, subnetting, DNS configurations, and routing mechanisms." },
  ];

  return (
    <div className="container mx-auto px-6 py-24 max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-12">
          About Me
        </h1>
        
        <div className="prose prose-invert max-w-none text-slate-300 mb-16 text-lg space-y-6">
          <p>
            Hello! I'm <strong className="text-blue-400">Atif Siddiqui</strong>, a proactive and enthusiastic Computer Science student and Full Stack Developer. I have a profound interest in exploring how technology can solve complex, real-world problems. My journey in tech started with a curiosity to understand how software functions under the hood, leading me to delve into algorithms, backend systems, and beautiful user interfaces.
          </p>
          <p>
            Currently, I'm pursuing my Bachelor of Technology at Lovely Professional University. My core philosophy is that good software should be highly performant, scalable, and intuitive. I am deeply obsessed with crafting clean code architectures and continuously seek ways to optimize system logic.
          </p>
          <p>
            Beyond project development, I dedicate a considerable subset of my time to competitive programming platforms like LeetCode, where I continually hone my logical and mathematical problem-solving skills, allowing me to approach backend bottlenecks with an optimized mindset.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="mb-20">
          <h2 className="text-3xl font-semibold text-white mb-8 flex items-center">
            <FaGraduationCap className="mr-3 text-blue-500" />
            Education Journey
          </h2>
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900 group-[.is-active]:bg-blue-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors">
                  <span className="text-sm font-bold">{index + 1}</span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-colors">
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                    <h3 className="font-bold text-white text-lg">{item.institution}</h3>
                    <time className="text-xs font-semibold text-blue-400 px-3 py-1.5 bg-blue-500/10 rounded-full border border-blue-500/20">{item.duration}</time>
                  </div>
                  <div className="text-blue-300 font-medium mb-3 pb-3 border-b border-slate-700">{item.degree}</div>
                  <div className="text-sm text-slate-300 leading-relaxed mb-4">{item.description}</div>
                  <div className="inline-block text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded border border-emerald-500/20 tracking-wide">{item.score}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Two Columns: Certs and Achievements */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Certificates */}
          <div>
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
              <FaCertificate className="mr-3 text-purple-500" />
              Licenses & Certifications
            </h2>
            <div className="space-y-4">
              {certificates.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="glass p-5 rounded-xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] group relative overflow-hidden"
                >
                  {/* Subtle Background Accent */}
                  <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-purple-500/5 to-transparent pointer-events-none" />
                  
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-slate-100 font-semibold group-hover:text-purple-300 transition-colors">{cert.name}</h3>
                    <span className="text-xs font-bold text-purple-400 shrink-0 ml-4 py-1.5 px-3 bg-purple-500/10 rounded-full border border-purple-500/20">{cert.date}</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-2 font-medium">{cert.issuer}</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{cert.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
              <FaTrophy className="mr-3 text-pink-500" />
              Milestones & Achievements
            </h2>
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="glass p-6 rounded-xl border border-slate-700/50 hover:border-pink-500/30 transition-all group"
              >
                <div className="flex items-center mb-4 text-emerald-400 bg-emerald-500/10 w-fit p-3 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
                  <FaCodeBranch size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">Solved 350+ Coding Questions</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Successfully analyzed and solved over 350 intricate algorithmic and data structure problems across various competitive programming platforms. This extensive practice has deeply ingrained patterns for optimized time and space complexities.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="glass p-6 rounded-xl border border-slate-700/50 hover:border-pink-500/30 transition-all group"
              >
                <div className="flex items-center mb-4 text-orange-400 bg-orange-500/10 w-fit p-3 rounded-lg group-hover:bg-orange-500/20 transition-colors">
                  <FaTrophy size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">LeetCode Ranking</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Consistently ranked in the top 45% of developers worldwide based strictly on global contest ratings. Competing regularly in intense, time-constrained environments has drastically improved my bug-tracking capabilities and logical speed.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
