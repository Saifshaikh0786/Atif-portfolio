"use client";

import { motion } from "framer-motion";
import { FaJava, FaReact, FaNodeJs, FaDocker, FaAws, FaGitAlt } from "react-icons/fa";
import { SiCplusplus, SiJavascript, SiMongodb, SiPostgresql, SiRedis, SiMysql, SiExpress, SiApachekafka, SiWebrtc, SiDjango } from "react-icons/si";
import { TbPlugConnected } from "react-icons/tb";

export default function Skills() {
  const categories = [
    {
      title: "Core Languages",
      description: "My foundational programming dialects used for heavy-lifting algorithmic logic and script composition.",
      skills: [
        { name: "C++", icon: <SiCplusplus className="text-blue-500" />, level: 90 },
        { name: "Java", icon: <FaJava className="text-red-500" />, level: 85 },
        { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" />, level: 95 },
        { name: "Python", icon: <span className="font-bold text-yellow-300 italic">Py</span>, level: 80 },
        { name: "C", icon: <span className="font-bold text-blue-400">C</span>, level: 85 },
      ],
    },
    {
      title: "Frameworks & Ecosystems",
      description: "Libraries and tools I utilize specifically to architect both frontend views and robust server-side routing.",
      skills: [
        { name: "React.js", icon: <FaReact className="text-cyan-400" />, level: 95 },
        { name: "Next.js", icon: <span className="text-white font-bold text-sm">Nx</span>, level: 90 },
        { name: "Node.js", icon: <FaNodeJs className="text-green-500" />, level: 85 },
        { name: "Express.js", icon: <SiExpress className="text-gray-300" />, level: 90 },
        { name: "Django", icon: <SiDjango className="text-green-700" />, level: 75 },
      ],
    },
    {
      title: "Database Infrastructures",
      description: "Systems employed for data persistence. Ranging from complex relational joins to rapid NoSQL key-value caching.",
      skills: [
        { name: "MongoDB", icon: <SiMongodb className="text-green-500" />, level: 90 },
        { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400" />, level: 85 },
        { name: "Redis", icon: <SiRedis className="text-red-500" />, level: 70 },
        { name: "MySQL", icon: <SiMysql className="text-blue-500" />, level: 85 },
      ],
    },
    {
      title: "Modern Technologies & Tools",
      description: "My arsenal for DevOps, streaming architectures, and real-time network protocol communication layers.",
      skills: [
        { name: "WebSocket", icon: <TbPlugConnected className="text-yellow-500" />, level: 95 },
        { name: "WebRTC", icon: <SiWebrtc className="text-blue-400" />, level: 75 },
        { name: "Kafka", icon: <SiApachekafka className="text-slate-200" />, level: 65 },
        { name: "Git / GitHub", icon: <FaGitAlt className="text-orange-500" />, level: 90 },
        { name: "CI / CD pipelines", icon: <FaDocker className="text-blue-500" />, level: 80 },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.95 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 100 }
    },
  };

  return (
    <div className="container mx-auto px-6 py-24 max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent mb-6 inline-block">
          Technical Arsenal
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          A deeply categorized breakdown of my technical competencies. This stack represents years of academic rigor, self-taught passion, and extensive hands-on architecture across the entire development cycle from client visuals to server scaling.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-12 lg:grid-cols-2"
      >
        {categories.map((category, idx) => (
          <motion.div 
            key={idx} 
            variants={itemVariants} 
            whileHover={{ y: -5 }}
            className="glass p-8 md:p-10 rounded-3xl border border-slate-700/50 hover:border-cyan-500/40 hover:shadow-[0_15px_40px_rgba(6,182,212,0.15)] transition-all duration-300 relative overflow-hidden group"
          >
            {/* Live Hover Glow Effect */}
            <div className="absolute -inset-x-0 -top-1/2 w-full h-[150%] bg-gradient-to-b from-cyan-500/5 to-transparent transform rotate-12 group-hover:rotate-0 transition-transform duration-700 pointer-events-none z-0"></div>
            
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {category.title}
              </h2>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8">
                {category.description}
              </p>

              <div className="space-y-6">
                {category.skills.map((skill, i) => (
                  <div key={i} className="flex flex-col space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <div className="bg-slate-800 p-2 rounded-lg border border-slate-700 text-xl shadow-inner text-center w-10 h-10 flex items-center justify-center">
                          {skill.icon}
                        </div>
                        <span className="text-base font-semibold text-slate-200 tracking-wide">{skill.name}</span>
                      </div>
                      <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-md border border-cyan-500/20">{skill.level}% Expertise</span>
                    </div>
                    {/* Animated Progress Bar */}
                    <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700/50 relative">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 + (i * 0.1) }}
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Decorative Soft Skills Tracker */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-20 glass p-10 rounded-3xl border border-slate-700/50 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
        <h3 className="text-2xl font-bold text-white mb-8 relative z-10">Soft Skills & Methodologies</h3>
        <div className="flex flex-wrap justify-center gap-4 relative z-10">
          {["Problem-Solving Mindset", "Agile & Scrum", "Cross-Functional Collaboration", "Adaptability", "Rapid Research & Learning", "Analytical Thinking"].map((softSkill, i) => (
            <motion.span 
              key={i}
              whileHover={{ scale: 1.1, y: -5 }}
              className="px-6 py-3 bg-slate-800/80 backdrop-blur border border-slate-600 rounded-full text-slate-200 font-semibold shadow-xl cursor-default hover:border-blue-400 hover:text-white transition-colors"
            >
              {softSkill}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
