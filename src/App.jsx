import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Sparkles, Monitor, Smartphone, Zap, 
  Layers, ChevronRight, Mail, MessageCircle
} from 'lucide-react';

// --- Animation Variants ---
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function NorthflowPortfolio() {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-[#2575fc] selection:text-white overflow-hidden">
      
      {/* Background Cinematic Gradients */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#6a11cb] opacity-[0.05] blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#2575fc] opacity-[0.05] blur-[120px] rounded-full mix-blend-screen" />
      </div>

      {/* --- NAVIGATION --- */}
      <nav className="fixed w-full top-0 z-50 bg-[#050505]/60 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter">
            North<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6a11cb] to-[#2575fc]">flow</span>.
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#process" className="hover:text-white transition-colors">Process</a>
          </div>
          <button className="px-5 py-2.5 text-sm font-semibold rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all">  
            <a
              href="https://wa.me/918075256462"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-sm font-semibold rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all">
              Let's Talk
            </a>
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div 
          initial="hidden" animate="visible" variants={fadeUp}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm mb-8 text-slate-300 backdrop-blur-sm"
        >
          <Sparkles size={16} className="text-[#2575fc]" />
          <span>Elevating local brands</span>
        </motion.div>

        <motion.h1 
          initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-6"
        >
          Premium websites for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6a11cb] to-[#2575fc]">
            modern local businesses.
          </span>
        </motion.h1>

        <motion.p 
          initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12"
        >
          Digital experiences tailored for gyms, cafés, salons, clinics, and hospitality brands that demand to stand out.
        </motion.p>

        <motion.div 
          initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <button className="px-8 py-4 rounded-full bg-gradient-to-r from-[#6a11cb] to-[#2575fc] text-white font-medium hover:shadow-[0_0_30px_-5px_rgba(37,117,252,0.4)] transition-all flex items-center justify-center gap-2">
            <a
              href="https://wa.me/918075256462"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#6a11cb] to-[#2575fc] text-white font-medium hover:shadow-[0_0_30px_-5px_rgba(37,117,252,0.4)] transition-all flex items-center justify-center gap-2">
              Get a Free Concept <ArrowRight size={18} />
            </a>
          </button>
          <button className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all">
            <a
              href="#work"
              className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all text-center">
  View Work
</a>
          </button>
        </motion.div>

        {/* Abstract Floating Dashboard UI Hint */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1 }}
          className="mt-24 w-full max-w-5xl h-64 md:h-96 rounded-t-3xl bg-gradient-to-b from-white/5 to-transparent border-t border-x border-white/10 relative overflow-hidden flex justify-center backdrop-blur-xl"
        >
          <div className="absolute top-0 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#2575fc] to-transparent opacity-50" />
          <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
        </motion.div>
      </section>

      {/* --- FEATURED WORK --- */}
      <section id="work" className="py-24 px-6 bg-black/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Featured Work.</h2>
            <p className="text-slate-400 text-lg">Case studies of brands we've elevated.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="group relative rounded-3xl bg-white/5 border border-white/10 overflow-hidden cursor-pointer"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-zinc-900 to-black p-8 relative">
                <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500" 
                     style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop)' }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <div className="flex gap-2 mb-3">
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 backdrop-blur-md">Gym</span>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 backdrop-blur-md">Web Design</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2"> Premium Gym Concept </h3>
                  <p className="text-slate-300 text-sm flex items-center gap-2 group-hover:text-[#2575fc] transition-colors">
                    View Case Study <ArrowRight size={16} />
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="group relative rounded-3xl bg-white/5 border border-white/10 overflow-hidden cursor-pointer"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-zinc-900 to-black p-8 relative">
                <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500" 
                     style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2000&auto=format&fit=crop)' }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <div className="flex gap-2 mb-3">
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 backdrop-blur-md">Café</span>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 backdrop-blur-md">E-commerce</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Premium Café Concept</h3>
                  <p className="text-slate-300 text-sm flex items-center gap-2 group-hover:text-[#2575fc] transition-colors">
                    View Case Study <ArrowRight size={16} />
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">What We Do.</h2>
          <p className="text-slate-400 text-lg">Comprehensive digital solutions for modern brands.</p>
        </motion.div>

        <motion.div 
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            { icon: <Monitor size={24} />, title: 'Website Design', desc: 'Cinematic, bespoke websites that capture your brand’s essence.' },
            { icon: <Smartphone size={24} />, title: 'Landing Pages', desc: 'High-converting pages designed for specific marketing campaigns.' },
            { icon: <Zap size={24} />, title: 'Performance Optimization', desc: 'Lightning-fast load times for better SEO and user retention.' },
            { icon: <Layers size={24} />, title: 'Website Redesigns', desc: 'Modernizing outdated sites to meet current digital standards.' },
            { icon: <Sparkles size={24} />, title: 'Modern Brand Presence', desc: 'Cohesive digital identities that build immediate trust.' },
            { icon: <Monitor size={24} />, title: 'Maintenance & Updates', desc: 'Ongoing technical support to keep your site running flawlessly.' }
          ].map((service, index) => (
            <motion.div 
              key={index} variants={fadeUp}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-[#2575fc]/20 flex items-center justify-center text-[#2575fc] mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- PROCESS --- */}
      <section id="process" className="py-24 px-6 bg-black/50 border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">How We Work.</h2>
            <p className="text-slate-400 text-lg">A streamlined, premium approach to building your digital presence.</p>
          </motion.div>

          <div className="space-y-8">
            {[
              { num: '01', title: 'Discovery', desc: 'We dive deep into your business, analyzing your target audience, competitors, and goals to build a strategic foundation.' },
              { num: '02', title: 'Concept', desc: 'Our team crafts high-fidelity visual concepts, establishing the cinematic aesthetic and user journey.' },
              { num: '03', title: 'Build', desc: 'Using modern tech (React, Tailwind), we develop a lightning-fast, mobile-first website with smooth animations.' },
              { num: '04', title: 'Launch', desc: 'We handle the deployment, SEO fundamentals, and performance checks to ensure a flawless public debut.' }
            ].map((step, index) => (
              <motion.div 
                key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
                className="flex gap-6 items-start p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-slate-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- WHY NORTHFLOW --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Built for growth. <br />Designed for trust.</h2>
            <p className="text-slate-400 text-lg mb-8">We don't just build websites. We engineer premium digital experiences that turn visitors into loyal customers.</p>
            <ul className="space-y-4">
              {['Modern, cinematic design', 'Mobile-first architecture', 'Lightning-fast loading speeds', 'Conversion-focused layouts', 'Premium user experience'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#6a11cb] to-[#2575fc] flex items-center justify-center">
                    <ChevronRight size={14} className="text-white" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="relative aspect-square rounded-full bg-gradient-to-tr from-[#6a11cb]/20 to-[#2575fc]/20 border border-white/10 flex items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            <div className="grid grid-cols-2 gap-4 p-8 w-full h-full rotate-12 scale-110">
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10" />
              <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 translate-y-12" />
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 -translate-y-8" />
              <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 translate-y-4" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24 px-6">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border border-white/10 p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2575fc] opacity-20 blur-[80px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#6a11cb] opacity-20 blur-[80px] rounded-full" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Want to see what your brand could look like?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">Get a free visual concept tailored to your business. No commitment, just a glimpse into your digital future.</p>
            <button className="px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2 mx-auto">
              <a
                href="https://wa.me/918075256462"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2 mx-auto">
                Let's Talk <ArrowRight size={20} />
              </a>
            </button>
          </div>
        </motion.div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/5 bg-black py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold tracking-tighter">
            North<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6a11cb] to-[#2575fc]">flow</span>.
          </div>
          
          <div className="flex items-center gap-6 text-slate-400">
            <a href="#" className="hover:text-white transition-colors flex items-center gap-2 text-sm">
              <Mail size={16} /> northflowda@gmail.com
            </a>
            <a href="#" className="hover:text-white transition-colors flex items-center gap-2 text-sm">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              @northflow.studio
            </a>
            <a
              href="https://wa.me/918075256462"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-2 text-sm">
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 text-center md:text-left text-slate-600 text-sm">
          © {new Date().getFullYear()} Northflow. Crafted for modern brands.
        </div>
      </footer>

    </div>
  );
}