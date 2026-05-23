import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Github, Linkedin, Mail, ArrowUpRight, Terminal, Code2, Database, Cpu, Download } from 'lucide-react';
import profileImage from '../imports/image.png';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [formStatus, setFormStatus] = useState('');
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setFormStatus('success');
        form.reset();
        setTimeout(() => setFormStatus(''), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  const handleDownloadResume = async () => {
    try {
      const response = await fetch('/Pon_Jayasri_V_Resume.pdf');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Pon_Jayasri_V_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading resume:', error);
      // Fallback: try opening in new tab
      window.open('/Pon_Jayasri_V_Resume.pdf', '_blank');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'projects', 'about', 'contact'];
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const projects = [
    {
      title: 'Aadhan - Tamil-Brahmi Script Converter',
      description: 'AI-powered web application that transforms ancient Tamil-Brahmi inscriptions into modern Tamil script using custom ML model and OCR preprocessing',
      tech: ['TypeScript', 'Python', 'Flask', 'TensorFlow', 'OpenCV'],
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&auto=format&fit=crop',
      link: 'https://lnkd.in/d8Auknnu',
      achievement: 'Research paper published • Tamil AI Hackathon Shortlisted',
    },
    {
      title: 'Wildflower - Beauty & Skincare Platform',
      description: 'Full-stack e-commerce platform for beauty parlour services with appointment booking, product management, and secure authentication',
      tech: ['React', 'Firebase', 'Firestore', 'JavaScript'],
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop',
      link: 'https://wildflower-455da.web.app',
      achievement: 'Built during internship at Hexo Innovation',
    },
    {
      title: 'Wireless Home Secure Alert System',
      description: 'IoT-based smart home security system with mobile control, password authentication, and real-time monitoring via Blynk platform',
      tech: ['ESP32', 'Blynk IoT', 'Embedded C', 'Arduino IDE'],
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&auto=format&fit=crop',
      link: '#',
      achievement: 'Presented at National Conference • Sethu Institute of Technology',
    },
    {
      title: 'Smart Assistance for Visually Impaired',
      description: 'IoT-based assistive navigation system using LiDAR sensor, GPS module, and audio feedback for safe navigation',
      tech: ['IoT', 'LiDAR', 'GPS Module', 'Audio Feedback'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop',
      link: '#',
      achievement: 'Smart India Hackathon 2024 Shortlisted • Manipal University Jaipur',
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#050816] text-white overflow-x-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 178, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 178, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Neon Glow Effects */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="fixed top-0 left-0 w-96 h-96 bg-[#00FFB2] opacity-10 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="fixed bottom-0 right-0 w-96 h-96 bg-[#14F195] opacity-10 blur-[120px] rounded-full translate-x-1/2 translate-y-1/2"
      />

      {/* Floating Binary Code */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-5">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -100, x: Math.random() * window.innerWidth }}
            animate={{ y: window.innerHeight + 100 }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
            className="absolute font-mono text-[#00FFB2] text-xs"
            style={{ left: `${Math.random() * 100}%` }}
          >
            {Math.random().toString(2).substring(2, 10)}
          </motion.div>
        ))}
      </div>

      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#050816]/80 border-b border-[#00FFB2]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 font-mono"
            >
              <Terminal className="w-5 h-5 text-[#00FFB2]" />
              <span className="text-lg font-bold text-[#00FFB2]">~/jayasri</span>
            </motion.div>

            <div className="hidden md:flex items-center gap-8 font-mono text-sm">
              {['home', 'projects', 'about', 'contact'].map((section) => (
                <motion.button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative transition-colors ${
                    activeSection === section ? 'text-[#00FFB2]' : 'text-[#B8BCC8] hover:text-white'
                  }`}
                >
                  <span className="text-[#00FFB2] mr-1">{'>'}</span>
                  {section}
                  {activeSection === section && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#00FFB2] shadow-[0_0_8px_rgba(0,255,178,0.6)]"
                    />
                  )}
                </motion.button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com/jxyxsr1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B8BCC8] hover:text-[#00FFB2] transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/ponjayasri07/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B8BCC8] hover:text-[#00FFB2] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:ponjayasri335@gmail.com"
                className="text-[#B8BCC8] hover:text-[#00FFB2] transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="font-mono text-[#00FFB2] text-sm mb-4 flex items-center gap-2"
              >
                {'> initialize_session'}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  _
                </motion.span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              >
                Pon Jayasri V
              </motion.h1>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-mono text-[#B8BCC8] text-xl mb-8"
              >
                <span className="text-[#00FFB2]">const</span> role ={' '}
                <span className="text-[#14F195]">"Full Stack & Embedded Systems Developer"</span>
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 0.5 }}
                  className="text-[#00FFB2]"
                >
                  ;
                </motion.span>
              </motion.div>
              <p className="text-[#B8BCC8] text-lg mb-12 leading-relaxed max-w-xl">
                Passionate about building innovative solutions across web applications and embedded systems.
                Exploring AI/ML integration with hands-on experience in IoT and full-stack development.
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('projects')}
                  className="px-8 py-4 bg-[#00FFB2] text-[#050816] font-mono font-bold rounded-full shadow-[0_0_20px_rgba(0,255,178,0.4)] hover:shadow-[0_0_30px_rgba(0,255,178,0.6)] transition-all flex items-center gap-2"
                >
                  View Projects
                  <ArrowUpRight className="w-5 h-5" />
                </motion.button>
                <motion.button
                  onClick={handleDownloadResume}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-transparent border-2 border-[#00FFB2] text-[#00FFB2] font-mono font-bold rounded-full hover:bg-[#00FFB2]/10 transition-all flex items-center gap-2"
                >
                  Download Resume
                  <Download className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 bg-transparent border-2 border-[#00FFB2] text-[#00FFB2] font-mono font-bold rounded-full hover:bg-[#00FFB2]/10 transition-all"
                >
                  Get In Touch
                </motion.button>
              </div>
            </motion.div>

            {/* Right: Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#00FFB2] opacity-20 blur-3xl rounded-full animate-pulse" />
                <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full border-4 border-[#00FFB2] shadow-[0_0_50px_rgba(0,255,178,0.3)] overflow-hidden">
                  <img
                    src={profileImage}
                    alt="Pon Jayasri V"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-[#14F195] rounded-full shadow-[0_0_30px_rgba(20,241,149,0.4)]" />
                <div className="absolute -top-4 -left-4 w-16 h-16 border-2 border-[#00FFB2] rounded-lg rotate-45 shadow-[0_0_20px_rgba(0,255,178,0.4)]" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[#B8BCC8] text-sm">scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-0.5 h-12 bg-gradient-to-b from-[#00FFB2] to-transparent"
          />
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="font-mono text-[#00FFB2] text-sm mb-4">{'> projects.list()'}</div>
            <h2 className="text-5xl font-bold mb-4">Featured Work</h2>
            <p className="text-[#B8BCC8] text-lg max-w-2xl">
              Selected projects showcasing technical expertise and innovative solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="relative h-full bg-gradient-to-br from-[#0A0F1F]/60 to-[#070B1A]/60 backdrop-blur-xl rounded-2xl border border-[#00FFB2]/20 overflow-hidden shadow-[0_0_20px_rgba(0,255,178,0.1)] hover:shadow-[0_0_40px_rgba(0,255,178,0.2)] transition-all">
                  {/* Corner Tech Lines */}
                  <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-[#00FFB2]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-[#00FFB2]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent opacity-60" />

                    {/* Scanline Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00FFB2]/10 to-transparent h-32 opacity-0 group-hover:opacity-100"
                      animate={{ y: ['-100%', '200%'] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-[#00FFB2] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[#B8BCC8] mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Achievement Badge */}
                    {project.achievement && (
                      <div className="mb-6 flex items-start gap-2">
                        <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#14F195] shadow-[0_0_8px_rgba(20,241,149,0.6)]" />
                        <p className="text-[#14F195] text-sm font-mono leading-relaxed">
                          {project.achievement}
                        </p>
                      </div>
                    )}

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          className="px-3 py-1 bg-[#00FFB2]/10 border border-[#00FFB2]/30 rounded-full text-[#00FFB2] text-sm font-mono hover:bg-[#00FFB2]/20 transition-colors"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    {/* Action Button */}
                    {project.link !== '#' ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[#00FFB2] font-mono text-sm group-hover:gap-3 transition-all hover:text-[#14F195]"
                      >
                        View Project
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <div className="flex items-center gap-2 text-[#8E94A7] font-mono text-sm">
                        <span className="text-[#00FFB2]">{'>'}</span> Project Details Available
                      </div>
                    )}
                  </div>

                  {/* Glow Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#00FFB2] to-transparent" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="font-mono text-[#00FFB2] text-sm mb-4">{'> about.load()'}</div>
            <h2 className="text-5xl font-bold mb-4">About Me</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-[#B8BCC8] text-lg leading-relaxed mb-6">
                I'm a developer passionate about building intelligent systems using software, AI, and embedded
                technology. I enjoy creating projects that combine web development, IoT, automation, and
                real-world problem solving. My interest in tech started from curiosity about how devices and
                applications work together, which led me to explore full-stack development, embedded systems,
                and AI-powered solutions.
              </p>
              <p className="text-[#B8BCC8] text-lg leading-relaxed mb-8">
                I love experimenting with new technologies, building practical projects, and turning ideas
                into interactive experiences — from smart automation systems to modern web applications.
              </p>

              {/* Skills */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <Code2 className="w-5 h-5 text-[#00FFB2]" />
                    </motion.div>
                    <h3 className="font-mono text-lg">Frontend & Web Development</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['React.js', 'JavaScript', 'Tailwind CSS', 'Firebase', 'Firestore'].map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0,255,178,0.3)' }}
                        className="px-4 py-2 bg-[#0A0F1F]/60 border border-[#00FFB2]/20 rounded-lg text-[#B8BCC8] text-sm cursor-pointer hover:border-[#00FFB2]/50 hover:text-[#00FFB2] transition-all"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <Cpu className="w-5 h-5 text-[#00FFB2]" />
                    </motion.div>
                    <h3 className="font-mono text-lg">Embedded Systems & IoT</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['ESP32', 'Arduino', 'Sensors & Automation', 'Bluetooth Communication'].map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0,255,178,0.3)' }}
                        className="px-4 py-2 bg-[#0A0F1F]/60 border border-[#00FFB2]/20 rounded-lg text-[#B8BCC8] text-sm cursor-pointer hover:border-[#00FFB2]/50 hover:text-[#00FFB2] transition-all"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <Database className="w-5 h-5 text-[#00FFB2]" />
                    </motion.div>
                    <h3 className="font-mono text-lg">AI & Computer Vision</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['OpenCV', 'TensorFlow', 'AI-based Authentication', 'Voice Assistant Systems'].map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0,255,178,0.3)' }}
                        className="px-4 py-2 bg-[#0A0F1F]/60 border border-[#00FFB2]/20 rounded-lg text-[#B8BCC8] text-sm cursor-pointer hover:border-[#00FFB2]/50 hover:text-[#00FFB2] transition-all"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-[#0A0F1F]/60 to-[#070B1A]/60 backdrop-blur-xl rounded-2xl border border-[#00FFB2]/20 p-8 shadow-[0_0_30px_rgba(0,255,178,0.1)] group hover:shadow-[0_0_40px_rgba(0,255,178,0.2)] transition-all">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#00FFB2]/20">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <span className="text-[#8E94A7] text-xs font-mono ml-2">~/about/stats</span>
                </div>

                <div className="font-mono text-sm space-y-4">
                  <div>
                    <span className="text-[#8E94A7]">{'// Education & Interests'}</span>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <span className="text-[#00FFB2]">field</span>
                    <span className="text-white">: </span>
                    <span className="text-[#14F195]">"Electronics & Communication Engineering"</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="text-[#00FFB2]">focus</span>
                    <span className="text-white">: </span>
                    <span className="text-[#14F195]">"Embedded Systems, AI & Full-Stack Development"</span>
                  </motion.div>
                  <div className="mt-8">
                    <span className="text-[#8E94A7]">{'// Achievements'}</span>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <span className="text-[#00FFB2]">hackathons_shortlisted</span>
                    <span className="text-white">: </span>
                    <span className="text-[#14F195]">["SIH 2024", "Tamil AI Hackathon"]</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <span className="text-[#00FFB2]">research_paper</span>
                    <span className="text-white">: </span>
                    <span className="text-[#14F195]">"Published - Tamil Brahmi Conversion"</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <span className="text-[#00FFB2]">bootcamp</span>
                    <span className="text-white">: </span>
                    <span className="text-[#14F195]">"PCB Design & 3D Printing"</span>
                  </motion.div>
                </div>

                {/* Data Stream Effect */}
                <motion.div
                  className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-[#00FFB2]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="font-mono text-[#00FFB2] text-sm mb-4">{'> contact.init()'}</div>
            <h2 className="text-5xl font-bold mb-4">Let's Connect</h2>
            <p className="text-[#B8BCC8] text-lg">
              Have a project in mind? Let's build something amazing together.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#0A0F1F]/60 to-[#070B1A]/60 backdrop-blur-xl rounded-2xl border border-[#00FFB2]/20 p-12 shadow-[0_0_40px_rgba(0,255,178,0.1)]"
          >
            <form
              action="https://formspree.io/f/xkoeggjw"
              method="POST"
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {formStatus === 'success' && (
                <div className="p-4 bg-[#00FFB2]/10 border border-[#00FFB2]/30 rounded-lg">
                  <p className="text-[#00FFB2] font-mono text-sm">
                    ✓ Message sent successfully! I'll get back to you soon.
                  </p>
                </div>
              )}
              {formStatus === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-red-400 font-mono text-sm">
                    ✗ Something went wrong. Please try again or email me directly.
                  </p>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block font-mono text-[#00FFB2] text-sm mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-[#050816]/50 border border-[#00FFB2]/30 rounded-lg text-white placeholder-[#8E94A7] focus:outline-none focus:border-[#00FFB2] focus:shadow-[0_0_10px_rgba(0,255,178,0.3)] transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-[#00FFB2] text-sm mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-[#050816]/50 border border-[#00FFB2]/30 rounded-lg text-white placeholder-[#8E94A7] focus:outline-none focus:border-[#00FFB2] focus:shadow-[0_0_10px_rgba(0,255,178,0.3)] transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block font-mono text-[#00FFB2] text-sm mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 bg-[#050816]/50 border border-[#00FFB2]/30 rounded-lg text-white placeholder-[#8E94A7] focus:outline-none focus:border-[#00FFB2] focus:shadow-[0_0_10px_rgba(0,255,178,0.3)] transition-all"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-[#00FFB2] text-sm mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 bg-[#050816]/50 border border-[#00FFB2]/30 rounded-lg text-white placeholder-[#8E94A7] focus:outline-none focus:border-[#00FFB2] focus:shadow-[0_0_10px_rgba(0,255,178,0.3)] transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={formStatus === 'success'}
                className="w-full py-4 bg-[#00FFB2] text-[#050816] font-mono font-bold rounded-full shadow-[0_0_20px_rgba(0,255,178,0.4)] hover:shadow-[0_0_30px_rgba(0,255,178,0.6)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formStatus === 'success' ? 'Message Sent!' : 'Send Message'}
              </motion.button>
            </form>

            {/* Alternative Contact */}
            <div className="mt-12 pt-8 border-t border-[#00FFB2]/20">
              <p className="text-center text-[#B8BCC8] mb-6 font-mono text-sm">Or reach out directly</p>
              <div className="flex justify-center gap-8">
                <a
                  href="mailto:ponjayasri335@gmail.com"
                  className="flex items-center gap-2 text-[#B8BCC8] hover:text-[#00FFB2] transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span className="font-mono text-sm">Email</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/ponjayasri07/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#B8BCC8] hover:text-[#00FFB2] transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  <span className="font-mono text-sm">LinkedIn</span>
                </a>
                <a
                  href="https://github.com/jxyxsr1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#B8BCC8] hover:text-[#00FFB2] transition-colors"
                >
                  <Github className="w-5 h-5" />
                  <span className="font-mono text-sm">GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-[#00FFB2]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="font-mono text-[#B8BCC8] text-sm">
              <span className="text-[#00FFB2]">©</span> 2026 Pon Jayasri V. All rights reserved.
            </div>
            <div className="font-mono text-[#8E94A7] text-xs">
              {'> crafted_with: ["React", "TypeScript", "Motion"]'}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
