"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaFolderOpen, FaServer, FaCogs } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "Real-Time Chat Application",
      date: "Jun' 2025 - Aug' 2025",
      type: "Full Stack Engineering",
      description: "A highly scalable and responsive real-time WebSocket-powered chat platform. The application is built to handle multiple concurrent users smoothly, ensuring zero message drops and sub-millisecond connection handling. It securely encrypts and stores chat histories in a NoSQL environment.",
      bullets: [
        "Enabled private one-to-one messaging, dynamic group chat rooms, and instant message delivery using low-latency Socket.IO event structures.",
        "Integrated core user experience features like modern typing indicators, live online/offline presence status updates, and auto-message synchronization upon reconnection.",
        "Engineered secure JWT-based authentication mechanisms ensuring that WebSocket streams remain tightly scoped and bidirectionally protected.",
        "Incorporated MongoDB for permanent message retention to ensure seamless conversation continuity across multiple client sessions."
      ],
      techStack: ["React.js", "Express.js", "Node.js", "MongoDB", "Socket.IO", "JWT Webhooks", "Tailwind CSS"],
      github: "https://github.com/siddiquiatif17",
      demo: "https://github.com/siddiquiatif17",
      icon: <FaServer />
    },
    {
      title: "Learning Buddy AI Assistant",
      date: "Mar' 2025 - May 2025",
      type: "AI & Model Integration",
      description: "An intelligent, context-aware learning assistant aimed at students and researchers. It takes in raw study materials or prompts and returns logically structured, highly readable explanations formatted dynamically. It functions as a personalized 24/7 tutor powered by Google's native LLM engines.",
      bullets: [
        "Architected an intelligent learning assistant framework utilizing Django that dynamically generates exact explanations, summaries, and answers to varying student queries by leveraging the native Google Gemini API.",
        "Implemented a completely clean, responsive user interface allowing students to instantly upload multi-page text or write direct queries, subsequently receiving AI-powered explanations that strictly preserve academic context context.",
        "Created a highly modular backend system with advanced Django views, forms, and secure templates to manage data transfer effectively.",
        "Secured external API communications with Gemini using strict environment-based API cryptographic keys and standard CORS protocol strategies."
      ],
      techStack: ["Django", "Python", "Google Gemini AI", "HTML5/CSS3", "JavaScript", "REST APIs"],
      github: "https://github.com/siddiquiatif17",
      demo: "https://github.com/siddiquiatif17",
      icon: <FaCogs />
    }
  ];

  return (
    <div className="container mx-auto px-6 py-24 max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-green-500 bg-clip-text text-transparent mb-6">
          Featured Projects
        </h1>
        <p className="text-slate-400 text-lg mb-16 max-w-3xl leading-relaxed">
          A showcase of my extensive technical undertakings. I pride myself on not just building functional code, but engineering complete products that combine beautiful user interfaces with heavily robust backend infrastructures. Below are my most recent professional and academic endeavors.
        </p>

        <div className="flex flex-col gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-3xl p-8 lg:p-12 border border-slate-700/50 hover:shadow-[0_10px_40px_rgba(59,130,246,0.15)] hover:border-blue-500/40 transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute -inset-x-0 -top-full h-full w-full bg-gradient-to-b from-blue-500/5 to-transparent transition-all duration-500 group-hover:top-0 border-none outline-none z-0"></div>
              
              <div className="relative z-10 grid lg:grid-cols-12 gap-10 items-start">
                {/* Information Side */}
                <div className="lg:col-span-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <span className="text-xs font-bold text-blue-400 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">{project.type}</span>
                      <span className="text-xs font-mono text-slate-400">{project.date}</span>
                    </div>
                    
                    <h3 className="text-3xl font-extrabold text-white mb-4 group-hover:text-blue-400 transition-colors flex items-center">
                      {project.title}
                    </h3>
                    
                    <p className="text-slate-300 text-base leading-relaxed mb-6">
                      {project.description}
                    </p>
                    
                    <ul className="space-y-3 mb-8">
                      {project.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start text-sm text-slate-400 leading-relaxed">
                          <span className="text-blue-500 mr-3 mt-1 text-xs">▹</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-2.5">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="text-xs font-medium px-3 py-1.5 bg-slate-900 shadow-inner text-slate-300 rounded border border-slate-700 hover:border-blue-500/50 hover:text-white transition-colors cursor-default">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions / Graphic Side */}
                <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-8 bg-slate-800/30 p-8 rounded-2xl border border-slate-700/50 h-full">
                  <div className="w-24 h-24 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-4xl text-blue-400 group-hover:scale-110 group-hover:border-blue-500 transition-all duration-500 shadow-xl">
                    {project.icon}
                  </div>
                  
                  <div className="w-full h-px bg-slate-700/50"></div>
                  
                  <div className="flex w-full space-x-4">
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex-1 flex flex-col items-center justify-center py-4 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700 transition-colors group/btn">
                      <FaGithub size={24} className="mb-2 group-hover/btn:scale-110 transition-transform" />
                      <span className="text-xs font-bold">Source Code</span>
                    </a>
                    <a href={project.demo} target="_blank" rel="noreferrer" className="flex-1 flex flex-col items-center justify-center py-4 rounded-xl bg-blue-600/20 text-blue-400 hover:text-white hover:bg-blue-600 border border-blue-500/30 transition-colors group/btn">
                      <FaExternalLinkAlt size={22} className="mb-2 group-hover/btn:scale-110 transition-transform" />
                      <span className="text-xs font-bold">Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
