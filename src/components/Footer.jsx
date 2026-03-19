import { FaHeart, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full glass py-8 border-t border-slate-800">
      <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-400 text-sm flex items-center">
          &copy; {new Date().getFullYear()} Atif Siddiqui. Crafted with <FaHeart className="text-red-500 mx-1" /> using Next.js.
        </p>
        
        <div className="flex space-x-5 text-slate-400">
          <a href="https://github.com/siddiquiatif17" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
            <span className="sr-only">GitHub</span>
            <FaGithub size={20} />
          </a>
          <a href="https://linkedin.com/in/atifsiddiqui17" target="_blank" rel="noreferrer" className="hover:text-blue-500 transition-colors">
            <span className="sr-only">LinkedIn</span>
            <FaLinkedin size={20} />
          </a>
          <a href="mailto:siddiquiiatif0128gmail.com" className="hover:text-white transition-colors">
            <span className="sr-only">Email</span>
            <FaEnvelope size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
