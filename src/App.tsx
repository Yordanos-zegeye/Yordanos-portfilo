import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  BrainCircuit, 
  Cpu, 
  Cloud, 
  Database, 
  Layers, 
  Terminal, 
  Sparkles,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
  ChevronRight,
  Mail,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-charcoal/80 backdrop-blur-lg border-bottom border-white/5 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-cyan-accent rounded-sm flex items-center justify-center">
            <span className="text-charcoal font-bold text-lg">YZ</span>
          </div>
          <span className="font-mono font-medium tracking-tighter text-white uppercase">Yordanos Zegeye</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          {['Expertise', 'Stack', 'Work', 'Services', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="hover:text-cyan-accent transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="px-4 py-2 bg-white text-charcoal rounded-full text-xs font-bold hover:bg-cyan-accent transition-colors">
            Hire Me
          </button>
        </div>
      </div>
    </nav>
  );
};

const BackgroundAnimation = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#0f172a_0%,transparent_50%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-accent/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse delay-700" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
      <BackgroundAnimation />
      
      <div className="relative z-10 max-w-5xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-cyan-accent mb-8"
        >
          <Sparkles size={12} />
          <span>Available for Q2 2026 Projects</span>
        </motion.div>

        <div className="space-y-4 mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter leading-tight"
          >
            <span className="text-gradient">Architecting</span> <span className="text-cyan-accent cyan-glow">Code</span>
            <br />
            <span className="text-gradient">Training</span> <span className="text-white">Intelligence</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl leading-relaxed"
          >
            I'm Yordanos Zegeye, bridging the gap between robust software engineering and cutting-edge AI implementation. 
            Senior Developer & AI Consultant for high-growth tech firms.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-charcoal rounded-full font-bold flex items-center justify-center gap-2 hover:bg-cyan-accent transition-all group">
            View Portfolio
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold hover:bg-white/10 transition-all">
            Consultation
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-cyan-accent to-transparent" />
      </motion.div>
    </section>
  );
};

const BentoGrid = () => {
  const expertise = [
    {
      title: "Software Engineering",
      role: "Senior Full-Stack Developer",
      desc: "Building scalable, distributed systems with a focus on performance and developer experience.",
      skills: ["React/Next.js", "Node.js/Go", "AWS/Cloud Arch", "PostgreSQL"],
      icon: <Code2 className="text-cyan-accent" />,
      color: "from-cyan-500/20 to-transparent",
      className: "md:col-span-2"
    },
    {
      title: "AI Training",
      role: "LLM Specialist & Consultant",
      desc: "Fine-tuning models and implementing RAG pipelines for enterprise-grade AI applications.",
      skills: ["PyTorch", "Prompt Eng.", "RAG Systems", "Fine-tuning"],
      icon: <BrainCircuit className="text-purple-400" />,
      color: "from-purple-500/20 to-transparent",
      className: "md:col-span-1"
    },
    {
      title: "Cloud Infrastructure",
      role: "DevOps & Scaling",
      desc: "Automating deployments and managing high-availability clusters.",
      skills: ["Docker", "Kubernetes", "Terraform", "CI/CD"],
      icon: <Cloud className="text-blue-400" />,
      color: "from-blue-500/20 to-transparent",
      className: "md:col-span-1"
    },
    {
      title: "Technical Strategy",
      role: "Consultant",
      desc: "Advising leadership on AI adoption and modern tech stack transitions.",
      skills: ["Roadmapping", "AI Audits", "Team Training", "Architecture"],
      icon: <Layers className="text-emerald-400" />,
      color: "from-emerald-500/20 to-transparent",
      className: "md:col-span-2"
    }
  ];

  return (
    <section id="expertise" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">The Dual Track</h2>
        <p className="text-slate-400 max-w-xl">A balanced approach to engineering and intelligence.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {expertise.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            className={cn(
              "glass rounded-3xl p-8 relative overflow-hidden group",
              item.className
            )}
          >
            <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", item.color)} />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <span className="text-xs font-bold text-cyan-accent uppercase tracking-widest mb-2 block">{item.role}</span>
              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">{item.desc}</p>
              
              <div className="flex flex-wrap gap-2">
                {item.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const TechStack = () => {
  const stack = [
    "Next.js", "TypeScript", "Python", "PyTorch", "OpenAI", "AWS", 
    "PostgreSQL", "Docker", "Kubernetes", "TailwindCSS", "Node.js", "Go"
  ];

  return (
    <section id="stack" className="py-24 bg-white/5 border-y border-white/5 overflow-hidden">
      <div className="flex flex-col items-center gap-12">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">Trusted Tech Stack</span>
        
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...stack, ...stack].map((tech, idx) => (
            <div key={idx} className="flex items-center gap-4 group">
              <div className="w-2 h-2 rounded-full bg-cyan-accent opacity-50 group-hover:opacity-100 transition-opacity" />
              <span className="text-4xl md:text-6xl font-bold text-slate-700 hover:text-white transition-colors cursor-default">
                {tech}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

const ProjectShowcase = () => {
  const projects = [
    {
      title: "NeuralFlow Engine",
      category: "AI Infrastructure",
      desc: "A custom RAG pipeline implementation for a Fortune 500 legal firm, reducing document retrieval time by 85%.",
      image: "https://picsum.photos/seed/ai1/800/600",
      tags: ["Python", "LangChain", "Pinecone"],
      link: "#"
    },
    {
      title: "SaaS Core Architecture",
      category: "Software Engineering",
      desc: "Lead the architectural redesign of a fintech platform handling $2B+ in annual transactions.",
      image: "https://picsum.photos/seed/dev1/800/600",
      tags: ["Next.js", "Go", "AWS"],
      link: "#"
    },
    {
      title: "Visionary AI Trainer",
      category: "AI Training",
      desc: "Developed a proprietary training curriculum for corporate teams to adopt generative AI safely.",
      image: "https://picsum.photos/seed/train1/800/600",
      tags: ["Consulting", "Workshops", "Strategy"],
      link: "#"
    }
  ];

  return (
    <section id="work" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Selected Work</h2>
          <p className="text-slate-400">Where engineering meets intelligence.</p>
        </div>
        <button className="hidden md:flex items-center gap-2 text-cyan-accent font-bold hover:underline">
          View all projects <ArrowUpRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 glass">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80" />
            </div>
            
            <span className="text-xs font-bold text-cyan-accent uppercase tracking-widest mb-2 block">
              {project.category}
            </span>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-accent transition-colors">
              {project.title}
            </h3>
            <p className="text-slate-400 mb-6 line-clamp-2">
              {project.desc}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] font-mono text-slate-500">#{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      name: "Technical Audit",
      price: "From $2,500",
      desc: "Deep dive into your codebase and infrastructure to identify bottlenecks and security risks.",
      features: ["Code Review", "Arch Audit", "Security Scan", "Report"],
      cta: "Book Audit",
      featured: false
    },
    {
      name: "AI Implementation",
      price: "Custom Quote",
      desc: "End-to-end development of custom LLM solutions, RAG pipelines, and agentic workflows.",
      features: ["Custom LLMs", "RAG Pipeline", "API Integration", "Support"],
      cta: "Get Started",
      featured: true
    },
    {
      name: "Corporate Training",
      price: "From $5,000",
      desc: "Intensive workshops for engineering teams on AI adoption and prompt engineering.",
      features: ["Team Training", "Curriculum", "Hands-on Labs", "Follow-up"],
      cta: "Schedule",
      featured: false
    }
  ];

  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional Services</h2>
        <p className="text-slate-400">Strategic consulting and high-end implementation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <div 
            key={idx}
            className={cn(
              "glass rounded-3xl p-10 flex flex-col relative",
              service.featured && "border-cyan-accent/30 bg-cyan-accent/5"
            )}
          >
            {service.featured && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-accent text-charcoal text-[10px] font-bold rounded-full uppercase tracking-widest">
                Most Popular
              </div>
            )}
            
            <h3 className="text-2xl font-bold text-white mb-2">{service.name}</h3>
            <div className="text-cyan-accent font-mono text-xl mb-6">{service.price}</div>
            <p className="text-slate-400 mb-8 text-sm leading-relaxed">{service.desc}</p>
            
            <div className="space-y-4 mb-10 flex-grow">
              {service.features.map(feature => (
                <div key={feature} className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 size={16} className="text-cyan-accent" />
                  {feature}
                </div>
              ))}
            </div>
            
            <button className={cn(
              "w-full py-4 rounded-xl font-bold transition-all",
              service.featured 
                ? "bg-cyan-accent text-charcoal hover:shadow-[0_0_20px_rgba(0,242,255,0.3)]" 
                : "bg-white/5 text-white hover:bg-white/10"
            )}>
              {service.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="glass rounded-[3rem] overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="p-12 md:p-20 bg-white/5">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white">Let's build the <span className="text-cyan-accent">future</span>.</h2>
          <p className="text-slate-400 mb-12 text-lg">
            Currently accepting new projects and consulting engagements for Q2 2026.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-accent group-hover:text-charcoal transition-all">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest">Email Me</p>
                <p className="text-white font-medium">hello@yordanoszegeye.dev</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-accent group-hover:text-charcoal transition-all">
                <Linkedin size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest">LinkedIn</p>
                <a href="https://www.linkedin.com/in/yordanos-zegeye-a4a9273b7/" target="_blank" rel="noreferrer" className="text-white font-medium hover:text-cyan-accent transition-colors">linkedin.com/in/yordanos-zegeye</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-12 md:p-20">
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-accent transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-accent transition-colors"
                  placeholder="john@company.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Subject</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-accent transition-colors appearance-none">
                <option className="bg-charcoal">Software Development</option>
                <option className="bg-charcoal">AI Consulting</option>
                <option className="bg-charcoal">Corporate Training</option>
                <option className="bg-charcoal">Other</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
              <textarea 
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-accent transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            
            <button className="w-full py-4 bg-cyan-accent text-charcoal rounded-xl font-bold hover:shadow-[0_0_20px_rgba(0,242,255,0.3)] transition-all">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-slate-800 rounded-sm flex items-center justify-center">
            <span className="text-white font-bold text-xs">YZ</span>
          </div>
          <span className="font-mono text-sm font-medium tracking-tighter text-slate-500 uppercase">© 2026 YORDANOS ZEGEYE</span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="https://www.linkedin.com/in/yordanos-zegeye-a4a9273b7/" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter size={20} /></a>
        </div>
        
        <div className="text-xs text-slate-600 font-mono">
          Built with React, Tailwind & Intelligence.
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal selection:bg-cyan-accent/30">
      <Navbar />
      
      <main>
        <Hero />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <BentoGrid />
        </motion.div>
        
        <TechStack />
        
        <ProjectShowcase />
        
        <div className="bg-gradient-to-b from-charcoal to-slate-dark">
          <Services />
          <Contact />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
