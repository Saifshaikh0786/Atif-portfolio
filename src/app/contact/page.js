"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPaperPlane } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="container mx-auto px-6 py-24 max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-orange-500 bg-clip-text text-transparent mb-6">
          Let's Build Something Extraordinary
        </h1>
        <p className="text-slate-400 text-lg mb-16 max-w-3xl leading-relaxed">
          Whether you are looking for an ambitious Full Stack Developer to bring into your scalable engineering team, have an exciting freelance project, or simply want to chat about modern web technologies like Next.js, Node architecture, or AI models — my inbox is always open. I typically respond within 12 hours.
        </p>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Details Left Side */}
          <div className="flex flex-col space-y-10">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-6">Contact Information</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                I am actively seeking full-time and freelance opportunities. Feel free to reach out to me directly utilizing any of the communication methods below. Let's schedule a call to discuss how I can leverage my deep knowledge of React, Python, and scalable backend infrastructure for your exact needs.
              </p>
            </div>

            <div className="space-y-6">
              <div 
                className="flex items-center space-x-6 glass p-6 rounded-2xl border border-slate-700/50 hover:border-pink-500/50 transition-all hover:bg-slate-800/80 cursor-pointer group"
                onClick={() => window.location.href = 'mailto:siddiquiiatif0128gmail.com'}
              >
                <div className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 p-4 rounded-xl text-pink-400 group-hover:scale-110 transition-transform">
                  <FaEnvelope size={28} />
                </div>
                <div>
                  <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Direct Email</h3>
                  <p className="text-white text-lg lg:text-xl font-medium break-all group-hover:text-pink-300 transition-colors">siddiquiiatif0128gmail.com</p>
                </div>
              </div>

              <div 
                className="flex items-center space-x-6 glass p-6 rounded-2xl border border-slate-700/50 hover:border-orange-500/50 transition-all hover:bg-slate-800/80 cursor-pointer group"
                onClick={() => window.location.href = 'tel:9696902605'}
              >
                <div className="bg-gradient-to-br from-orange-500/20 to-yellow-500/20 p-4 rounded-xl text-orange-400 group-hover:scale-110 transition-transform">
                  <FaPhone size={28} />
                </div>
                <div>
                  <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Phone / WhatsApp</h3>
                  <p className="text-white text-lg lg:text-xl font-medium group-hover:text-orange-300 transition-colors">+91 9696902605</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 glass p-6 rounded-2xl border border-slate-700/50 group">
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-4 rounded-xl text-blue-400 group-hover:scale-110 transition-transform">
                  <FaMapMarkerAlt size={28} />
                </div>
                <div>
                  <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Current Base</h3>
                  <p className="text-white text-lg lg:text-xl font-medium">Lovely Professional University, Punjab, India</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-4">Connect on Socials</h3>
              <div className="flex space-x-4">
                <a href="https://github.com/siddiquiatif17" target="_blank" rel="noreferrer" className="flex items-center justify-center space-x-2 glass px-6 py-4 rounded-xl hover:scale-105 transition-all text-slate-300 hover:text-white hover:bg-slate-800 border-slate-700/50">
                  <FaGithub size={24} />
                  <span className="font-semibold">GitHub</span>
                </a>
                <a href="https://linkedin.com/in/atifsiddiqui17" target="_blank" rel="noreferrer" className="flex items-center justify-center space-x-2 glass px-6 py-4 rounded-xl hover:scale-105 transition-all text-blue-400 hover:text-blue-300 hover:bg-blue-900/20 border-blue-500/20">
                  <FaLinkedin size={24} />
                  <span className="font-semibold">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center relative"
          >
            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-[80px] opacity-20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-orange-500 rounded-full mix-blend-multiply filter blur-[80px] opacity-20 pointer-events-none" />
            
            <div className="glass w-full p-10 lg:p-14 rounded-3xl border border-slate-700/50 relative overflow-hidden shadow-2xl">
              <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold text-white mb-3">Send a Message</h2>
                <p className="text-slate-400 text-sm">Fill out the detailed form below and I will receive an instant notification directly to my inbox.</p>
              </div>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all font-medium placeholder-slate-600"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all font-medium placeholder-slate-600"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all font-medium placeholder-slate-600"
                    placeholder="Project Inquiry / Job Opportunity"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Your Message</label>
                  <textarea
                    id="message"
                    rows={6}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all font-medium placeholder-slate-600 resize-none leading-relaxed"
                    placeholder="Hello Atif, I came across your portfolio and would like to discuss..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full py-5 rounded-xl bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold text-lg flex items-center justify-center space-x-3 hover:shadow-[0_0_25px_rgba(236,72,153,0.5)] transition-all transform hover:-translate-y-1"
                >
                  <span>Transmit Message</span>
                  <FaPaperPlane size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
