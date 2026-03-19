"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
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
        
        {/* Left Side: Text and Intro */}
        <div className="lg:w-1/2 flex flex-col items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
            className="inline-flex items-center space-x-2 bg-slate-800/80 backdrop-blur-md border border-slate-700/50 px-5 py-2.5 rounded-full mb-8 text-blue-400 font-bold text-sm shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:border-blue-400 transition-colors cursor-default"
          >
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping absolute ml-[-2px]"></div>
            <div className="w-2 h-2 rounded-full bg-blue-400 relative"></div>
            <span className="ml-2 pl-2 border-l border-slate-700">Open To New Opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 leading-[1.1]"
          >
            Hi, I'm <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent inline-block pb-2">Atif Siddiqui</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-slate-300 max-w-xl mb-10 leading-relaxed font-medium"
          >
            I am a heavily driven Full Stack Software Engineer bridging the gap between high-performance backend infrastructure and gorgeous, interactive frontend ecosystems. Deeply experienced in React, Node.js, and complex algorithmic architectures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full justify-center lg:justify-start"
          >
            <Link
              href="/projects"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_35px_rgba(59,130,246,0.6)] flex items-center justify-center space-x-3 hover:-translate-y-1"
            >
              <span>View Projects</span>
              <FaArrowRight size={14} />
            </Link>
            <a
              href="/about"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800/50 backdrop-blur-md border border-slate-600/50 hover:border-blue-400/50 hover:bg-slate-700/50 text-white font-bold transition-all flex items-center justify-center hover:-translate-y-1 shadow-lg"
            >
              More About Me
            </a>
          </motion.div>

          {/* Socials Under Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-slate-400"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mr-2 hidden sm:block">Network:</span>
            <a href="https://github.com/siddiquiatif17" target="_blank" rel="noreferrer" className="flex items-center space-x-2 glass px-4 py-2 rounded-lg hover:text-white hover:bg-slate-800 border border-slate-700/50 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-blue-500/20">
              <FaGithub size={18} />
              <span className="text-sm font-semibold">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/atifsiddiqui17" target="_blank" rel="noreferrer" className="flex items-center space-x-2 glass px-4 py-2 rounded-lg hover:text-blue-400 hover:bg-slate-800 border border-slate-700/50 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-blue-500/20">
              <FaLinkedin size={18} />
              <span className="text-sm font-semibold">LinkedIn</span>
            </a>
          </motion.div>
        </div>

        {/* Right Side: High-Tech Profile Image Component with Live Tech Rings & Terminal Elements */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:w-1/2 w-full mt-16 lg:mt-0 relative flex justify-center items-center perspective-1000"
        >
          {/* Animated Tech Rings Behind Image */}
          <div className="absolute w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] border border-blue-500/20 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none"></div>
          <div className="absolute w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] border border-purple-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse] pointer-events-none"></div>
          
          {/* Main Photo Wrapper */}
          <div className="relative group z-20">
            {/* Hexagonal/Rounded Photo Mask */}
            <div className="w-64 h-64 sm:w-80 sm:h-80 relative rounded-3xl overflow-hidden border-2 border-slate-700/50 shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-20 transition-all duration-500 group-hover:border-blue-500/50 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.4)]">
              <Image 
                src="/atif.jpg" 
                alt="Atif Siddiqui Portrait" 
                fill 
                className="object-cover object-center transform transition-transform duration-700 group-hover:scale-110" 
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Live Floating Tech Badges */}
            <motion.div 
               animate={{ y: [0, -15, 0] }} 
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -top-6 -right-6 glass p-3 border border-blue-500/40 rounded-xl shadow-lg z-30"
            >
               <FaCode size={28} className="text-blue-400" />
            </motion.div>

            <motion.div 
               animate={{ y: [0, 15, 0] }} 
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -bottom-8 -left-8 glass p-3 border border-purple-500/40 rounded-xl shadow-lg z-30"
            >
               <FaServer size={28} className="text-purple-400" />
            </motion.div>

            <motion.div 
               animate={{ y: [0, -10, 0] }} 
               transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-1/2 -right-12 glass p-2 border border-pink-500/40 rounded-xl shadow-lg z-30 flex items-center space-x-2"
            >
               <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse"></div>
               <span className="text-xs font-bold text-pink-400 pr-1 tracking-wider">LIVE</span>
            </motion.div>

            {/* Holographic Data Card under Image */}
            <div className="absolute -bottom-16 right-[-20%] sm:right-[-10%] glass border border-slate-700/50 rounded-xl p-4 shadow-2xl z-30 w-64 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden sm:block">
              <div className="text-xs text-slate-400 font-mono mb-2 flex items-center space-x-2">
                <span className="text-green-400">●</span>
                <span>System Analytics</span>
              </div>
              <div className="flex justify-between items-center bg-slate-800/80 p-2 rounded mb-2 border border-slate-700">
                 <span className="text-[10px] text-slate-300">Backend Optimization</span>
                 <span className="text-[10px] text-emerald-400 font-bold">100%</span>
              </div>
              <div className="flex justify-between items-center bg-slate-800/80 p-2 rounded border border-slate-700">
                 <span className="text-[10px] text-slate-300">Frontend Rendering</span>
                 <span className="text-[10px] text-emerald-400 font-bold">~0ms</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Massive Live Statistics Banners Grid */}
      <div className="container mx-auto px-6 max-w-7xl relative z-10 mb-32 mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="glass p-6 text-center rounded-2xl border border-slate-700/50 hover:border-blue-500/40 hover:bg-slate-800 transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              <h3 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </h3>
              <p className="text-slate-400 text-xs md:text-sm font-bold uppercase tracking-wider">{stat.label}</p>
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
          <div className="inline-flex items-center space-x-2 bg-pink-500/10 border border-pink-500/20 px-4 py-1.5 rounded-full mb-6">
             <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
             <span className="text-pink-400 text-xs font-bold uppercase tracking-widest">Core Philosophies</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Why Hire Me?</h2>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto mb-6">I am obsessed with the intersection of flawless logic and brilliant aesthetic. Here is what I prioritize in every codebase I touch.</p>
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
              <div className="flex flex-col sm:flex-row items-start sm:space-x-6 space-y-4 sm:space-y-0">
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

        <div className="grid md:grid-cols-3 gap-8 text-center sm:text-left">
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
              
              <div className="relative z-10 flex flex-col items-center">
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
