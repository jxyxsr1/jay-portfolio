import { BookOpen, Trophy, Briefcase, GraduationCap, User } from "lucide-react";
import { motion } from "motion/react";

export function About() {
  const skills = {
    "Programming Languages": [
      "Python",
      "JavaScript",
      "TypeScript",
      "C/C++",
      "Embedded C",
      "HTML5",
      "CSS3"
    ],
    "Frameworks & Libraries": [
      "React.js",
      "Flask",
      "TensorFlow",
      "OpenCV",
      "React Router",
      "Tailwind CSS"
    ],
    "IoT & Hardware": [
      "ESP32",
      "Node MCU",
      "Arduino IDE",
      "LiDAR Sensors",
      "GPS Modules",
      "Blynk Platform"
    ],
    "Tools & Platforms": [
      "Firebase",
      "Firestore",
      "Git & GitHub",
      "Cloud Integration",
      "Machine Learning",
      "OCR Systems"
    ]
  };

  const education = [
    {
      degree: "Bachelor's in Computer Science",
      institution: "Current Student",
      focus: "Specializing in IoT, Machine Learning, and Web Development"
    }
  ];

  const experience = [
    {
      title: "Full-Stack Development Intern",
      company: "Hexoinnovation",
      duration: "3 Months",
      description: "Developed Wildflower, a full-stack beauty parlour and skincare e-commerce platform using React.js and Firebase"
    }
  ];

  const highlights = [
    {
      icon: Trophy,
      title: "Hackathons & Competitions",
      items: [
        "Winner - 2-Day OpenAI Buildathon",
        "Smart India Hackathon 2024 Finalist - Manipal University, Jaipur",
        "Tamil AI Hackathon Presentation Round - AAA College of Engineering"
      ],
      gradient: "from-yellow-500 to-orange-600"
    },
    {
      icon: BookOpen,
      title: "Research & Publications",
      items: [
        "Published: 'AADHAN: Intelligent Transformation of Tamil Brahmi into Modern Tamil Script'",
        "Presented at International Conference on Heritage, Culture and Technological Innovations",
        "Focus: Cultural preservation through AI and technology"
      ],
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      icon: GraduationCap,
      title: "Conferences & Certifications",
      items: [
        "National Conference - Sethu Institute of Technology",
        "International Conference - A.P.C. Mahalaxmi College for Women",
        "Multiple project certifications and recognitions"
      ],
      gradient: "from-purple-500 to-pink-600"
    }
  ];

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
            <User className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400">My Journey</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h1>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            A dedicated Computer Science student passionate about leveraging technology 
            to solve real-world problems and preserve cultural heritage
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8 mb-12 hover:border-cyan-500/50 transition-all"
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full" />
            My Journey
          </h2>
          <div className="space-y-4 text-slate-300">
            <p>
              I'm Pon Jayasri V, a Computer Science student with a deep passion for innovation 
              and technology. My journey in tech has been driven by a desire to create meaningful 
              solutions that make a real impact—from preserving ancient Tamil heritage through 
              AI to developing assistive technologies for visually impaired individuals.
            </p>
            <p>
              My work spans multiple domains including IoT-based smart systems, machine learning 
              applications, and full-stack web development. I believe in the power of technology 
              to bridge the gap between tradition and modernity, making cultural artifacts 
              accessible while solving contemporary challenges.
            </p>
            <p>
              Through hackathons, research conferences, and hands-on projects, I've developed 
              a comprehensive skill set that combines theoretical knowledge with practical 
              implementation. Each project I undertake is an opportunity to learn, innovate, 
              and contribute to the tech community.
            </p>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8 mb-12 hover:border-cyan-500/50 transition-all"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-cyan-400" />
            Education
          </h2>
          {education.map((edu, idx) => (
            <div key={idx} className="mb-6 last:mb-0">
              <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
              <p className="text-cyan-400 font-medium">{edu.institution}</p>
              <p className="text-slate-400 mt-2">{edu.focus}</p>
            </div>
          ))}
        </motion.div>

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8 mb-12 hover:border-cyan-500/50 transition-all"
        >
          <div className="flex items-center gap-2 mb-6">
            <Briefcase className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-bold text-white">Experience</h2>
          </div>
          {experience.map((exp, idx) => (
            <div key={idx} className="mb-6 last:mb-0">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                <span className="text-cyan-400 text-sm font-medium px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full">
                  {exp.duration}
                </span>
              </div>
              <p className="text-purple-400 font-medium mb-2">{exp.company}</p>
              <p className="text-slate-300">{exp.description}</p>
            </div>
          ))}
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8 mb-12 hover:border-cyan-500/50 transition-all"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full" />
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, skillList], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <h3 className="text-lg font-semibold text-white mb-3">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-sm hover:border-cyan-500/50 hover:text-cyan-400 transition-all"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Highlights */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {highlights.map((highlight, idx) => {
            const Icon = highlight.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-cyan-500/50 transition-all"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-10 h-10 bg-gradient-to-br ${highlight.gradient} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {highlight.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {highlight.items.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="flex items-start gap-2 text-slate-300 text-sm"
                    >
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-xl p-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Areas of Interest
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Machine Learning & AI",
              "IoT & Embedded Systems",
              "Cultural Heritage Tech",
              "Assistive Technologies",
              "Full-Stack Development",
              "Cloud Computing",
              "Computer Vision",
              "Smart Home Automation"
            ].map((interest, idx) => (
              <motion.div
                key={interest}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="bg-slate-900/50 border border-slate-700 p-4 rounded-lg text-center font-medium text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-all"
              >
                {interest}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
