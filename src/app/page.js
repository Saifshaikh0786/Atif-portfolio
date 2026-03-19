"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaArrowRight, FaCode, FaServer, FaDatabase, FaRocket, FaLaptopCode, FaCogs, FaUsers, FaChartLine } from "react-icons/fa";

export default function Home() {
  const features = [
    {
      icon: <FaCode size={24} className="text-blue-400" />,
      title: "Frontend Engineering",
      desc: "Architecting immersive, highly responsive user interfaces utilizing modern React.js patterns, advanced state management, and pixel-perfect NextJS rendering.",
    },
    {
      icon: <FaServer size={24} className="text-purple-400" />,
      title: "Backend Architecture",
      desc: "Building highly scalable, rapid APIs in Node.js, Express, and Django frameworks with seamless event-driven operations like Kafka and strict WebSockets.",
    },
    {
      icon: <FaDatabase size={24} className="text-pink-400" />,
      title: "Database Optimization",
      desc: "Optimizing relational (PostgreSQL, MySQL) and NoSQL (MongoDB, Redis) databases ensuring sub-millisecond retrieval and complex aggregations.",
    },
  ];

  const valueProps = [
    {
      title: "Algorithmic Precision",
      icon: <FaLaptopCode className="text-cyan-400" size={32} />,
      content: "Having solved over 350 intricate coding problems across major platforms and ranking in the top 45% of global LeetCode competitors, I write time-and-space optimized code automatically.",
    },
    {
      title: "Full Stack Independence",
      icon: <FaCogs className="text-pink-500" size={32} />,
      content: "I don't just write scripts; I build software. From the initial database schema design in PostgreSQL or MongoDB, all the way to deploying reactive glassmorphism user interfaces in React.",
    },
    {
      title: "Real-Time Systems",
      icon: <FaChartLine className="text-green-400" size={32} />,
      content: "Deep experience with Socket.IO and WebRTC. I specialize in building zero-latency communication tools—like my Real-Time Chat App—handling multiple active bi-directional streams.",
    },
    {
      title: "Team & Adaptability",
      icon: <FaUsers className="text-orange-400" size={32} />,
      content: "As a B.Tech student at Lovely Professional University, I heavily participate in hackathons and group projects, thriving in agile, sprint-based environments where clear communication is paramount.",
    },
  ];

  const stats = [
    { number: "350+", label: "Algorithms Solved" },
    { number: "Top 45%", label: "LeetCode Rank" },
    { number: "15+", label: "Technologies Mastered" },
    { number: "7.96", label: "University CGPA" },
  ];

  return (
    <div className="relative min-h-screen flex flex-col justify-start overflow-hidden pt-10 pb-32">
      {/* Background Live Blob Effects */}
      <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-blue-500 rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-blob pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-purple-500 rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-blob animation-delay-2000 pointer-events-none" />
      <div className="absolute -bottom-32 left-1/3 w-[700px] h-[700px] bg-pink-500 rounded-full mix-blend-multiply filter blur-[120px] opacity-10 animate-blob animation-delay-4000 pointer-events-none" />

      {/* Hero Section */}
      <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col lg:flex-row items-center justify-between text-center lg:text-left gap-12 mt-12 mb-24">
        <div className="lg:w-3/5">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
            className="inline-flex items-center space-x-2 bg-slate-800/60 backdrop-blur-md border border-slate-700/50 px-5 py-2.5 rounded-full mb-8 text-blue-400 font-bold text-sm shadow-[0_0_15px_rgba(59,130,246,0.15)] hover:border-blue-400 transition-colors cursor-default"
          >
            <FaRocket size={16} className="animate-pulse" />
            <span>Actively Seeking New Opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 leading-[1.1]"
          >
            Hi, I'm <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent inline-block pb-2">Atif Siddiqui</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 max-w-2xl mb-12 leading-relaxed mx-auto lg:mx-0 font-medium"
          >
            I am a heavily driven Full Stack Software Engineer bridging the gap between high-performance backend infrastructure and gorgeous, interactive frontend ecosystems. Deeply experienced in React, Node.js, Django, and WebSockets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 justify-center lg:justify-start"
          >
            <Link
              href="/projects"
              className="w-full sm:w-auto px-10 py-5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_35px_rgba(59,130,246,0.6)] flex items-center justify-center space-x-3 hover:-translate-y-1"
            >
              <span>Explore My Projects</span>
              <FaArrowRight size={14} />
            </Link>
            <a
              href="/about"
              className="w-full sm:w-auto px-10 py-5 rounded-xl bg-slate-800/50 backdrop-blur-md border border-slate-600/50 hover:border-blue-400/50 hover:bg-slate-700/50 text-white font-bold transition-all flex items-center justify-center hover:-translate-y-1 shadow-lg"
            >
              More About Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16 flex items-center justify-center lg:justify-start space-x-8 text-slate-400"
          >
            <div className="flex items-center space-x-4">
              <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Connect:</span>
              <a href="https://github.com/siddiquiatif17" target="_blank" rel="noreferrer" className="glass p-3 rounded-xl hover:text-white hover:bg-slate-800 hover:border-slate-500 transition-all duration-300 hover:scale-110 shadow-lg">
                <FaGithub size={24} />
              </a>
              <a href="https://www.linkedin.com/in/atifsiddiqui17" target="_blank" rel="noreferrer" className="glass p-3 rounded-xl hover:text-blue-500 hover:bg-slate-800 hover:border-blue-500/50 transition-all duration-300 hover:scale-110 shadow-lg">
                <FaLinkedin size={24} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side Code Terminal Preview Graphic */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotateY: -15 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:w-2/5 w-full mt-16 lg:mt-0 perspective-1000 hidden md:block"
        >
          <div className="w-full rounded-2xl bg-slate-900 border border-slate-700 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden transform transition-transform hover:scale-105 duration-500 origin-center relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full filter blur-2xl pointer-events-none"></div>
            <div className="flex items-center px-4 py-3 bg-slate-800 border-b border-slate-700">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500 font-bold hover:opacity-80 transition-opacity"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 font-bold hover:opacity-80 transition-opacity"></div>
                <div className="w-3 h-3 rounded-full bg-green-500 font-bold hover:opacity-80 transition-opacity"></div>
              </div>
              <div className="mx-auto text-xs text-slate-400 font-mono font-medium">developer@atif:~/portfolio</div>
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed text-slate-300 bg-slate-900/95 backdrop-blur-md">
              <p><span className="text-green-400 font-bold">➜</span> <span className="text-cyan-400 font-bold">~</span> <span className="text-white font-bold">whoami</span></p>
              <p className="mt-2 text-yellow-300">"Atif Siddiqui - Full Stack Engineer (React/Node/Python)"</p>
              
              <p className="mt-5"><span className="text-green-400 font-bold">➜</span> <span className="text-cyan-400 font-bold">~</span> <span className="text-white font-bold">cat quick_overview.json</span></p>
              <pre className="mt-2 text-blue-300 max-w-full overflow-hidden text-ellipsis">
{`{
  "degree": "B.Tech CSE @ LPU",
  "focus": "Scalable Systems & AI",
  "frontend": ["React", "Next.js", "Tailwind"],
  "backend": ["Node.js", "Django", "Express"],
  "databases": ["PostgreSQL", "MongoDB", "Redis"],
  "mission": "Write Clean Code"
}`}
              </pre>
              <p className="mt-4"><span className="text-green-400 font-bold">➜</span> <span className="text-cyan-400 font-bold">~</span> <span className="text-white font-bold">npm run start_career</span></p>
              <p className="mt-2 text-green-400 font-bold animate-pulse">Server running on port 2026...</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Massive Live Statistics Banners Grid */}
      <div className="container mx-auto px-6 max-w-7xl relative z-10 mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="glass p-6 text-center rounded-2xl border border-slate-700/50 hover:border-blue-500/40 hover:bg-slate-800 transition-all duration-300"
            >
              <h3 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </h3>
              <p className="text-slate-400 text-sm md:text-base font-bold uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* "Why Work With Me" Section */}
      <div className="container mx-auto px-6 max-w-7xl relative z-10 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Why Hire Me?</h2>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto mb-6">I am obsessed with the intersection of flawless logic and brilliant aesthetic. Here is what I prioritize in every codebase I touch.</p>
          <div className="h-1.5 w-32 bg-gradient-to-r from-pink-500 to-orange-500 mx-auto rounded-full shadow-[0_0_15px_rgba(236,72,153,0.5)]"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {valueProps.map((prop, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="glass p-10 rounded-3xl border border-slate-700/50 hover:border-pink-500/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-slate-700 group-hover:bg-gradient-to-b group-hover:from-pink-500 group-hover:to-orange-500 transition-colors duration-500"></div>
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {prop.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">{prop.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-base">{prop.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expanded Quick Features Section */}
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Core Competencies</h2>
          <div className="h-1.5 w-32 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass p-10 rounded-3xl border border-slate-700/50 hover:border-purple-500/50 hover:shadow-[0_15px_40px_rgba(168,85,247,0.2)] transition-all duration-300 relative overflow-hidden group"
            >
              {/* Background Glow */}
              <div className="absolute -inset-x-0 -top-full h-full w-full bg-gradient-to-b from-purple-500/5 to-transparent group-hover:top-0 transition-all duration-700 pointer-events-none -pl-8 -pt-8"></div>
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center shadow-lg mb-8 transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
