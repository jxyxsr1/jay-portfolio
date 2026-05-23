import { ExternalLink, Award, Users, Code2 } from "lucide-react";
import { motion } from "motion/react";

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string[];
  technologies: string[];
  achievements: string[];
  team?: string[];
  link?: string;
  category: string;
}

const projects: Project[] = [
  {
    id: "aadhan",
    title: "Aadhan / Tamizhi - Tamil-Brahmi Script Converter",
    description: "AI-powered intelligent transformation system for converting ancient Tamil-Brahmi inscriptions into modern Tamil script",
    longDescription: [
      "Developed 'Aadhan' (also known as 'Tamizhi'), a Tamil-Brahmi to Modern Tamil Script Converter Website that preserves language history through technology.",
      "The system features a custom Tamil-Brahmi keyboard and a trained AI model that converts uploaded images of Tamil Brahmi script into modern Tamil text.",
      "Built to help researchers, students, and schools preserve and learn ancient Tamil scripts more easily, bridging ancient heritage with modern technology."
    ],
    technologies: [
      "HTML",
      "CSS",
      "TypeScript",
      "Python",
      "Flask",
      "Machine Learning",
      "OCR Preprocessing",
      "TensorFlow",
      "OpenCV",
      "Custom Tamil-Brahmi Dataset"
    ],
    achievements: [
      "Winner at 2-Day OpenAI Buildathon",
      "Selected for presentation round at Tamil AI Hackathon - AAA College of Engineering and Technology (Round-1: Aug 26, 2025, Round-2: Sep 19, 2025)",
      "Presented research paper 'AADHAN: Intelligent Transformation of Tamil Brahmi into Modern Tamil Script' at International Conference on Heritage, Culture and Technological Innovations - A.P.C. Mahalaxmi College for Women, Thoothukudi (Feb 17, 2026)",
      "Research paper proceedings officially published"
    ],
    team: ["Abinadevi V", "Varalakshmi V"],
    link: "https://lnkd.in/d8Auknnu",
    category: "Machine Learning & AI"
  },
  {
    id: "smart-door",
    title: "Wireless Home Secure Alert System",
    description: "IoT-based smart home security and access control system using ESP32 and Blynk mobile application",
    longDescription: [
      "Developed an IoT-based smart home security and access control system that allows users to remotely control and monitor door access through a password-based authentication mechanism over Wi-Fi.",
      "The ESP32 verifies entered passwords, makes access decisions, controls the lock system, and activates LED/Buzzer indicators for security alerts.",
      "The system supports access logging with date and time monitoring for comprehensive security tracking."
    ],
    technologies: [
      "ESP32",
      "Blynk IoT Platform",
      "Embedded C",
      "Arduino IDE",
      "Wi-Fi Communication",
      "LED & Buzzer Indicators",
      "Node MCU",
      "Cloud Integration"
    ],
    achievements: [
      "Presented at National Conference at Sethu Institute of Technology",
      "Paper title: 'Development of Secure Wireless Door Lock System using Node MCU and Cloud Integration'",
      "Received certificate of participation"
    ],
    category: "IoT & Embedded Systems"
  },
  {
    id: "visually-impaired",
    title: "Smart Home Assistance System for Visually Impaired",
    description: "IoT-based assistive technology system designed to help visually impaired individuals navigate safely",
    longDescription: [
      "Designed an IoT-based assistive system using LiDAR sensor, GPS module, and audio feedback to help visually impaired individuals navigate safely.",
      "The system provides real-time environmental awareness and guidance through intelligent sensor integration and audio cues.",
      "Focused on creating an accessible and practical solution for daily navigation challenges faced by visually impaired users."
    ],
    technologies: [
      "LiDAR Sensor",
      "GPS Module",
      "Audio Feedback System",
      "IoT",
      "Embedded Systems"
    ],
    achievements: [
      "Shortlisted for Smart India Hackathon 2024 - Hardware Edition",
      "Participated in SIH 2024 at Manipal University, Jaipur, Rajasthan (Dec 11-15, 2024)",
      "Represented team 'Spanavi's Innovation'"
    ],
    team: ["Team Spanavi's Innovation"],
    category: "IoT & Assistive Technology"
  },
  {
    id: "wildflower",
    title: "Wildflower - Beauty Parlour & Skincare E-Commerce Platform",
    description: "Full-stack beauty parlour and skincare web application with e-commerce functionality and appointment scheduling",
    longDescription: [
      "Developed a comprehensive full-stack beauty parlour and skincare web application using React.js and Firebase.",
      "The platform allows users to explore skincare and makeup products, book beauty appointments, manage orders, and securely authenticate accounts.",
      "Features dynamic product pages, cart and checkout functionality, customer reviews, and appointment booking with a modern responsive UI.",
      "Created during a 3-month internship at Hexoinnovation company."
    ],
    technologies: [
      "React.js",
      "Firebase",
      "Firestore Database",
      "Firebase Authentication",
      "JavaScript",
      "HTML5",
      "CSS3",
      "React Router"
    ],
    achievements: [
      "Completed as part of 3-month internship at Hexoinnovation",
      "Implemented full e-commerce workflow with authentication",
      "Created reusable component architecture with dynamic routing"
    ],
    link: "https://wildflower-455da.web.app",
    category: "Full-Stack Development"
  }
];

export function Projects() {
  const categories = Array.from(new Set(projects.map(p => p.category)));

  return (
    <div className="min-h-screen py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-full text-sm font-medium mb-6">
            <Code2 className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400">Portfolio Showcase</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My Projects
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A showcase of innovative solutions spanning IoT, Machine Learning, 
            and Full-Stack Development
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl hover:border-cyan-500/50 transition-all overflow-hidden"
            >
              <div className="p-8">
                {/* Project Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <div className="inline-block px-3 py-1 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-full text-sm font-medium mb-3">
                      <span className="text-cyan-400">{project.category}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-500 group-hover:bg-clip-text transition-all">
                      {project.title}
                    </h2>
                    <p className="text-slate-400 text-lg">
                      {project.description}
                    </p>
                  </div>
                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all whitespace-nowrap"
                    >
                      View Project
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>
                  )}
                </div>

                {/* Long Description */}
                <div className="mb-6 space-y-3">
                  {project.longDescription.map((paragraph, idx) => (
                    <p key={idx} className="text-slate-300">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <span className="w-1 h-4 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full" />
                    Technologies & Tools
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-sm hover:border-cyan-500/50 hover:text-cyan-400 transition-all"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                {project.achievements.length > 0 && (
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Award className="w-5 h-5 text-yellow-500" />
                      <h3 className="text-sm font-semibold text-white">
                        Achievements & Recognition
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {project.achievements.map((achievement, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-start gap-2 text-slate-300"
                        >
                          <span className="text-cyan-400 mt-1">•</span>
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Team */}
                {project.team && project.team.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Users className="w-5 h-5 text-purple-500" />
                      <h3 className="text-sm font-semibold text-white">
                        Team
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.team.map((member) => (
                        <span
                          key={member}
                          className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-300 rounded-lg text-sm"
                        >
                          {member}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Categories Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Project Categories
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((category, idx) => {
              const count = projects.filter(p => p.category === category).length;
              const gradients = [
                "from-cyan-500 to-blue-600",
                "from-purple-500 to-pink-600",
                "from-green-500 to-emerald-600"
              ];
              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-cyan-500/50 transition-all"
                >
                  <div className={`text-4xl font-bold bg-gradient-to-r ${gradients[idx]} bg-clip-text text-transparent mb-2`}>
                    {count}
                  </div>
                  <div className="text-slate-400 font-medium">{category}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
