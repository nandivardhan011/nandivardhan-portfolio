import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import "./App.css"
import LoadingScreen from "./LoadingScreen"

function App() {
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [selectedGallery, setSelectedGallery] = useState(null)

  

const galleryItems = [
  {
    image: "/gallery-battery-hub.jpg",
    title: "AI-Enabled Battery Swapping Hub",
    category: "Embedded Systems · IoT",
    description:
      "An AI-enabled EV battery swapping system with RFID authentication and real-time battery monitoring using ESP32, STM32, INA219, Firebase and TinyML.",
  },

  {
    image: "/gallery-v2v-cars.jpg",
    title: "V2V Communication System",
    category: "ESP32 · Wireless Communication",
    description:
      "Two ESP32-based vehicles designed to exchange real-time safety information for collision warnings, emergency alerts and intelligent transportation.",
  },

  {
    image: "/gallery-v2v-demo.jpg",
    title: "V2V Project Demonstration",
    category: "Project Demonstration",
    description:
      "Demonstration of the V2V communication system with vehicle-to-vehicle alerts and real-time safety information presented during the project showcase.",
  },

  {
    image: "/gallery-pet-feeder.jpg",
    title: "Automatic Pet Feeder",
    category: "ESP8266 · IoT",
    description:
      "An IoT-based automatic pet feeder designed to provide scheduled feeding with remote monitoring and control using an ESP8266.",
  },

  {
    image: "/gallery-hardware-earthquack-prototype.jpg",
    title: "Earthquake Monitoring Prototype",
    category: "Embedded Hardware",
    description:
      "An embedded earthquake monitoring prototype built with sensors and a microcontroller to detect seismic activity and provide local alerts.",
  },

  {
    image: "/gallery-technosummit.jpg",
    title: "TechnoSummit 2025",
    category: "SDG Innovation Challenge",
    description:
      "Participated in the SDG Innovation Challenge at TechnoSummit 2025 with the AI-enabled battery swapping hub project.",
  },

  {
    image: "/gallery-team-technosummit.jpg",
    title: "TechnoSummit Project Demonstration",
    category: "Team · Innovation Challenge",
    description:
      "Team project demonstration at TechnoSummit 2025, presenting an embedded IoT solution and explaining the system architecture and working.",
  },

  {
    image: "/gallery-ectf.jpg",
    title: "MITRE eCTF 2026",
    category: "Embedded Security",
    description:
      "Participated in the 2026 MITRE Embedded Capture the Flag competition, gaining hands-on exposure to embedded security challenges.",
  },
]
  const [selectedCertificate, setSelectedCertificate] = useState(0)
  useEffect(() => {
  const certificateTimer = setInterval(() => {
    setSelectedCertificate((current) => {
      return (current + 1) % 4
    })
  }, 5000)

  return () => clearInterval(certificateTimer)
}, [])


const certificates = [
  {
    number: "01",
    title: "Embedded System Developer",
    subtitle: "Virtual Internship",
    issuer: "AICTE · EduSkills · Microchip",
    description:
      "Successfully completed a 10-week Embedded System Developer Virtual Internship during April–June 2025.",
    date: "April – June 2025",
    extra: "10 Weeks",
    image: "/certificate-internship.jpg",
  },

  {
    number: "02",
    title: "Embedded System Application",
    subtitle: "and IoT Programming – L1",
    issuer: "TARAS Systems & Solutions",
    description:
      "Successfully completed certification training on Embedded System Application and IoT Programming – L1.",
    date: "April 11 – 13, 2025",
    extra: "L1 Certification",
    image: "/certificate-taras-l1.jpg",
  },

  {
    number: "03",
    title: "IIOT Programming",
    subtitle: "& Automation – L2",
    issuer: "TARAS Systems & Solutions",
    description:
      "Successfully completed certification training on IIOT Programming & Automation – L2.",
    date: "October 24 – 26, 2025",
    extra: "L2 Certification",
    image: "/certificate-taras-l2.jpg",
  },

  {
    number: "04",
    title: "Altium 365",
    subtitle: "Design Management",
    issuer: "Altium",
    description:
      "Completed an Altium-approved program of study and assessment for Altium 365 Design Management.",
    date: "March 18, 2025",
    extra: "Altium Certification",
    image: "/certificate-altium.jpg",
  },
]

const certificate = certificates[selectedCertificate]
    const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: "01",
      title: "Vehicle-to-Vehicle (V2V) Communication System",
      shortDescription:
        "ESP32-based real-time wireless communication for collision warning and emergency alerts.",
      category: "Wireless IoT · ESP32",
      tags: ["ESP32", "Wireless", "IoT"],
      description:
        "A real-time V2V communication system built on ESP32 that enables vehicles to exchange safety-critical information wirelessly. Designed for intelligent transportation and road safety scenarios.",
      highlights: [
        "Developed ESP32-based wireless communication for real-time exchange of vehicle safety data.",
        "Implemented collision warning and emergency alert transmission between vehicles.",
        "Designed system architecture for intelligent transportation and road safety applications."
      ],
      tech: [
        "ESP32",
        "Wireless Comms",
        "Real-time Systems",
        "IoT",
        "Embedded C"
      ],
      github: "https://github.com/nandivardhan011/V2V-Communication-System"
    },

    {
      id: "02",
      title: "AI-Enabled Smart Battery Swapping Hub for EVs",
      shortDescription:
        "NFC-authenticated EV battery management with Firebase and ML health prediction.",
      category: "Embedded IoT · AI · EV",
      tags: ["ESP32", "NFC", "Firebase"],
      description:
        "An intelligent battery swapping system designed for EV applications with authentication, battery monitoring, cloud logging and battery health prediction.",
      highlights: [
        "Developed an embedded battery swapping system using STM32 and ESP32.",
        "Implemented RFID-based authentication and battery access logging.",
        "Integrated INA219 sensors for voltage and current monitoring.",
        "Used Firebase for cloud synchronization and data logging.",
        "Integrated TinyML-based battery health prediction."
      ],
      tech: [
        "STM32",
        "ESP32",
        "RFID",
        "INA219",
        "Firebase",
        "TinyML"
      ],
      github: "https://github.com/nandivardhan011/AI-Enabled-Battery-Swapping-Hub-Using-ESP32"
    },

    {
      id: "03",
      title: "Earthquake Monitoring System",
      shortDescription:
        "Seismic monitoring system using MPU6050 and OLED with alert functionality.",
      category: "Embedded Monitoring · IoT",
      tags: ["MPU6050", "OLED", "IoT"],
      description:
        "An embedded earthquake monitoring concept that detects abnormal vibration and provides local warning information.",
      highlights: [
        "Used MPU6050 for motion and vibration sensing.",
        "Displayed monitoring information on an OLED display.",
        "Designed the system for real-time seismic event detection."
      ],
      tech: [
        "MPU6050",
        "OLED",
        "Microcontroller",
        "Embedded C"
      ],
      github: "https://github.com/nandivardhan011/Earthquake-Detection-System-using-ESP32"
    },

    {
      id: "04",
      title: "ESP32-CAM Surveillance Robot",
      shortDescription:
        "Wi-Fi enabled surveillance robot with live camera streaming.",
      category: "Robotics · Computer Vision",
      tags: ["ESP32-CAM", "Wi-Fi", "Robot"],
      description:
        "A compact surveillance robot based on ESP32-CAM that provides wireless camera streaming for remote monitoring.",
      highlights: [
        "Built a Wi-Fi-enabled surveillance platform using ESP32-CAM.",
        "Implemented live video streaming for remote monitoring.",
        "Integrated the camera module with a mobile/remote-controlled robot platform."
      ],
      tech: [
        "ESP32-CAM",
        "Wi-Fi",
        "Robotics",
        "Embedded Systems"
      ],
      github: "https://github.com/nandivardhan011"
    },

    {
      id: "05",
      title: "Automatic Pet Feeder System",
      shortDescription:
        "Scheduled remote feeding system using ESP8266.",
      category: "IoT Automation",
      tags: ["ESP8266", "IoT", "Automation"],
      description:
        "An IoT-based automatic pet feeder designed to provide scheduled feeding with remote control capabilities.",
      highlights: [
        "Designed an automated feeding mechanism.",
        "Used ESP8266 for IoT connectivity.",
        "Implemented scheduled feeding functionality."
      ],
      tech: [
        "ESP8266",
        "IoT",
        "Automation",
        "Embedded C"
      ],
      github: "https://github.com/nandivardhan011"
    },

    {
      id: "06",
      title: "Radar-Based Obstacle Detection",
      shortDescription:
        "Arduino ultrasonic radar system with live obstacle visualization.",
      category: "Embedded · Robotics",
      tags: ["Arduino", "Ultrasonic", "Radar"],
      description:
        "An ultrasonic radar-based obstacle detection system that scans the surrounding area and provides a live visualization of detected objects.",
      highlights: [
        "Used ultrasonic sensing for obstacle distance measurement.",
        "Implemented scanning-based obstacle detection.",
        "Created a live visualization of detected obstacles."
      ],
      tech: [
        "Arduino",
        "Ultrasonic Sensor",
        "Servo",
        "Embedded C"
      ],
      github: "https://github.com/nandivardhan011/Ultrasonic-Radar-System-Using-Arduino"
    }
  ]
  return (
  <div className="app-wrapper">

    <AnimatePresence>
      {loading && (
        <LoadingScreen
          onComplete={() => setLoading(false)}
        />
      )}
    </AnimatePresence>

    <div className={`portfolio ${darkMode ? "dark-mode" : ""}`}>
      {/* ================= NAVBAR ================= */}

      <motion.header
        className="navbar"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="logo">
          <span className="logo-dot"></span>
          NVR
        </div>

        <nav className="nav-menu">
          <a className="active" href="#overview">Overview</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certifications</a>
          <a href="#timeline">Timeline</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

       <div className="nav-actions">
        <motion.button
  className={`theme-toggle ${darkMode ? "dark-active" : ""}`}
  onClick={() => setDarkMode(!darkMode)}
  aria-label="Toggle dark mode"
  whileTap={{ scale: 0.92 }}
>
  <motion.span
    className="theme-toggle-icon"
    animate={{
      rotate: darkMode ? 180 : 0,
      scale: darkMode ? 1 : 0.95
    }}
    transition={{
      duration: 0.35,
      ease: "easeInOut"
    }}
  >
    {darkMode ? "☀" : "☾"}
  </motion.span>
</motion.button>
  {/* GitHub */}
  <a
    className="social-button"
    href="https://github.com/nandivardhan011"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.22c0 4.51 2.87 8.33 6.84 9.68.5.1.68-.22.68-.49v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1.01.07 1.54 1.06 1.54 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.15-4.56-5.08 0-1.12.39-2.03 1.02-2.75-.1-.26-.44-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.9c.85 0 1.7.12 2.5.36 1.91-1.32 2.75-1.05 2.75-1.05.54 1.41.2 2.45.1 2.71.63.72 1.02 1.63 1.02 2.75 0 3.94-2.35 4.81-4.58 5.07.36.32.68.94.68 1.9v2.77c0 .27.18.6.69.49A10.23 10.23 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  </a>

  {/* LinkedIn */}
  <a
    className="social-button"
    href="https://www.linkedin.com/in/b-nandivardhan-reddy/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.94 8.5A1.94 1.94 0 1 0 6.94 4.62a1.94 1.94 0 0 0 0 3.88ZM5.25 9.94h3.38V20H5.25V9.94ZM10.75 9.94H14v1.37h.05c.45-.85 1.56-1.75 3.2-1.75 3.42 0 4.05 2.25 4.05 5.18V20h-3.38v-4.66c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46V20h-3.38V9.94Z"
      />
    </svg>
  </a>

  {/* Resume */}
  <a
    className="navbar-resume-button"
    href="/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    View Resume ↗
  </a>

</div>
      </motion.header>


      {/* ================= OVERVIEW ================= */}

      <main>
        

        <section className="dashboard" id="overview">

          {/* PROFILE */}

          <motion.section
            className="profile-card card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >

            <div className="profile-image-wrapper">
              <img
                src="/profile.png"
                alt="B Nandivardhan Reddy"
                className="profile-image"
              />
            </div>

            <h1>B Nandivardhan Reddy</h1>

            <h2>
              Embedded Systems & IoT Engineer
            </h2>

            <p className="profile-description">
              Building firmware, sensor integration, and real-time systems
              using STM32, ESP32, Raspberry Pi and connected technologies.
              Interested in embedded systems, IoT, robotics and intelligent
              hardware solutions.
            </p>

            <div className="profile-buttons">

              <a
                href="#projects"
                className="primary-button"
              >
                See Projects
              </a>

              <a
                href="#contact"
                className="secondary-button"
              >
                Contact Me
              </a>

            </div>

          </motion.section>


          {/* STATUS */}

          <motion.section
            className="status-card card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >

            <p className="card-label">
              STATUS
            </p>

            <div className="status-row">
              <span className="status-dot"></span>

              <strong>
                Open to internships
              </strong>
            </div>

            <p className="muted-text">
              Embedded Systems & IoT roles
            </p>

          </motion.section>


          {/* PROJECT COUNT */}

          <motion.section
            className="projects-count-card card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >

            <p className="card-label">
              PROJECTS
            </p>

            <div className="project-number">
              06
            </div>

            <p className="project-caption">
              End-to-end builds
            </p>

          </motion.section>


          {/* FOCUS */}

          <motion.section
            className="focus-card card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >

            <p className="card-label">
              FOCUS AREAS
            </p>

            <div className="tags">
              <span>Firmware</span>
              <span>IoT</span>
              <span>Robotics</span>
              <span>PCB Design</span>
            </div>

          </motion.section>


          {/* QUICK CONTACT */}

          <motion.section
            className="contact-card card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >

            <p className="card-label">
              QUICK CONTACT
            </p>

            <div className="contact-item">
              <span className="contact-icon">✉</span>
              <span>Email</span>
            </div>

            <div className="contact-item">
              <span className="contact-icon">☎</span>
              <span>Call</span>
            </div>

            <div className="contact-item">
              <span className="contact-icon">in</span>
              <span>LinkedIn</span>
            </div>

          </motion.section>

        </section>


       {/* ================= TECHNICAL SKILLS ================= */}

<motion.section
  className="skills-section"
  id="skills"
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.15 }}
  transition={{ duration: 0.7 }}
>

  <div className="section-heading">

    <p>
      TECHNICAL STACK
    </p>

    <h2>
      What I Work With
    </h2>

    <span>
      Hardware, firmware, communication, IoT and development tools.
    </span>

  </div>


  <div className="skills-network">


    {/* ================= PROGRAMMING ================= */}

    <motion.div
      className="skill-group programming"
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: 0.05,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{
        y: -7,
        scale: 1.02
      }}
    >

      <h3>
        Programming
      </h3>

      <div className="skill-list">

        <span>C</span>

        <span>Embedded C</span>

        <span>Python (Basic)</span>

      </div>

    </motion.div>


    {/* ================= MICROCONTROLLERS ================= */}

    <motion.div
      className="skill-group microcontrollers"
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: 0.12,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{
        y: -7,
        scale: 1.02
      }}
    >

      <h3>
        Microcontrollers
      </h3>

      <div className="skill-list">

        <span>Arduino</span>

        <span>Raspberry Pi</span>

        <span>STM32</span>

        <span>ESP32/8266</span>

        <span>LPC2148</span>

      </div>

    </motion.div>


    {/* ================= PROTOCOLS ================= */}

    <motion.div
      className="skill-group protocols"
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: 0.19,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{
        y: -7,
        scale: 1.02
      }}
    >

      <h3>
        Protocols
      </h3>

      <div className="skill-list">

        <span>UART</span>

        <span>I2C</span>

        <span>SPI</span>

        <span>CAN Bus</span>

        <span>PWM</span>

      </div>

    </motion.div>


    {/* ================= TOOLS ================= */}

    <motion.div
      className="skill-group tools"
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: 0.26,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{
        y: -7,
        scale: 1.02
      }}
    >

      <h3>
        Tools & IDE
      </h3>

      <div className="skill-list">

        <span>STM32CubeIDE</span>

        <span>Keil uVision</span>

        <span>Arduino IDE</span>

        <span>EasyEDA</span>

        <span>Git/GitHub</span>

      </div>

    </motion.div>


    {/* ================= IOT ================= */}

    <motion.div
      className="skill-group iot"
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: 0.33,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{
        y: -7,
        scale: 1.02
      }}
    >

      <h3>
        IoT & Cloud
      </h3>

      <div className="skill-list">

        <span>Firebase</span>

        <span>Twilio API</span>

        <span>MQTT</span>

      </div>

    </motion.div>


    {/* ================= CENTER CORE ================= */}

    <motion.div
      className="skill-core"
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay: 0.4,
        type: "spring",
        stiffness: 120,
        damping: 12
      }}
      whileHover={{
        scale: 1.08,
        rotate: 2
      }}
    >

      <div className="core-icon">
        ⚡
      </div>

      <h3>
        EMBEDDED
      </h3>

      <p>
        CORE
      </p>

    </motion.div>


  </div>

</motion.section>


        {/* ================= FUTURE SECTIONS ================= */}

        <section id="projects"></section>
        {/* ================= PROJECTS ================= */}

<motion.section
  className="projects-section"
  id="projects"
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.1 }}
  transition={{ duration: 0.7 }}
>
  <div className="projects-heading">

    <div className="projects-title">
      <div className="projects-icon">
        ▦
      </div>

      <div>
        <span>02</span>
        <h2>Projects</h2>
      </div>
    </div>

    <div className="projects-count">
      6 builds
    </div>

  </div>


  <div className="projects-grid">

    {projects.map((project, index) => (

      <motion.article
        key={project.id}
        className={`project-card project-${project.id}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: index * 0.08
        }}
        whileHover={{
          y: -6
        }}
        onClick={() => setSelectedProject(project)}
      >

        <div className="project-top">

          <span className="project-number">
            {project.id}
          </span>

          <button
            className="project-arrow"
            onClick={(event) => {
              event.stopPropagation()
              setSelectedProject(project)
            }}
          >
            ↗
          </button>

        </div>


        <h3>
          {project.title}
        </h3>

        <p>
          {project.shortDescription}
        </p>


        <div className="project-tags">

          {project.tags.map((tag) => (
            <span key={tag}>
              {tag}
            </span>
          ))}

        </div>

      </motion.article>

    ))}

  </div>

</motion.section>
{/* ================= PROJECT MODAL ================= */}

<AnimatePresence>

  {selectedProject && (

    <motion.div
      className="project-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedProject(null)}
    >

      <motion.div
        className="project-modal"
        initial={{
          opacity: 0,
          scale: 0.92,
          y: 30
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          scale: 0.92,
          y: 30
        }}
        transition={{
          duration: 0.3
        }}
        onClick={(event) => event.stopPropagation()}
      >

        <button
          className="modal-close"
          onClick={() => setSelectedProject(null)}
        >
          ×
        </button>


        <h2>
          {selectedProject.title}
        </h2>


        <div className="modal-category">
          {selectedProject.category}
        </div>


        <p className="modal-description">
          {selectedProject.description}
        </p>


        <h4>
          KEY HIGHLIGHTS
        </h4>


        <ul className="project-highlights">

          {selectedProject.highlights.map((highlight, index) => (

            <li key={index}>
              {highlight}
            </li>

          ))}

        </ul>


        <h4>
          TECH STACK
        </h4>


        <div className="modal-tech">

          {selectedProject.tech.map((tech) => (

            <span key={tech}>
              {tech}
            </span>

          ))}

        </div>


        <a
          className="github-project-button"
          href={selectedProject.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => {
            if (selectedProject.github === "#") {
              event.preventDefault()
            }
          }}
        >
          <span>●</span>
          View on GitHub
        </a>

      </motion.div>

    </motion.div>

  )}

</AnimatePresence>
       {/* ================= TIMELINE ================= */}

<motion.section
  className="timeline-section"
  id="timeline"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.1 }}
  transition={{ duration: 0.7 }}
>

  <div className="timeline-heading">
    <p>MY JOURNEY</p>

    <h2>Education & Experience</h2>

    <span>
      My academic journey, achievements and industry experience.
    </span>
  </div>


  <div className="timeline-list">

    {/* B.TECH */}

    <motion.div
      className="timeline-entry"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >

      <div className="timeline-icon education-icon">
        🎓
      </div>

      <div className="timeline-content">

        <span className="timeline-date">
          2024 – 2027
        </span>

        <h3>
          B.Tech — Electronics & Communication Engineering
        </h3>

        <p className="timeline-place">
          KL Deemed to be University, Guntur
        </p>

      </div>

    </motion.div>


    {/* eCTF */}

    <motion.div
      className="timeline-entry"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >

      <div className="timeline-icon achievement-icon">
        🏆
      </div>

      <div className="timeline-content">

        <span className="timeline-date">
          2026
        </span>

        <h3>
          2026 eCTF Participant
        </h3>

        <p className="timeline-place">
          MITRE
        </p>

        <ul>
          <li>
            Participated in MITRE's Embedded Capture the Flag —
            a national-level embedded security competition.
          </li>
        </ul>

      </div>

    </motion.div>


    {/* TECHNOSUMMIT */}

    <motion.div
      className="timeline-entry"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >

      <div className="timeline-icon achievement-icon">
        🏆
      </div>

      <div className="timeline-content">

        <span className="timeline-date">
          2025
        </span>

        <h3>
          SDG Innovation Challenge — Project Demonstrator
        </h3>

        <p className="timeline-place">
          Techno Summit 2025 · Sathyabama Institute
        </p>

      </div>

    </motion.div>


    {/* WORK EXPERIENCE */}

    <motion.div
      className="timeline-entry"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >

      <div className="timeline-icon work-icon">
        💼
      </div>

      <div className="timeline-content">

        <span className="timeline-date">
          JAN – JUN 2024
        </span>

        <h3>
          Junior Quality Inspector
        </h3>

        <p className="timeline-place">
          SMILE Electronics Limited · Bengaluru
        </p>

        <ul>

          <li>
            Inspected PCB assemblies and verified soldering quality
            and component placement.
          </li>

          <li>
            Performed visual inspections and functional testing
            for manufacturing compliance.
          </li>

          <li>
            Assisted in defect analysis and rework coordination.
          </li>

        </ul>

      </div>

    </motion.div>


    {/* DIPLOMA */}

    <motion.div
      className="timeline-entry"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >

      <div className="timeline-icon education-icon">
        🎓
      </div>

      <div className="timeline-content">

        <span className="timeline-date">
          2021 – 2024
        </span>

        <h3>
          Diploma — Electronics & Communication Engineering
        </h3>

        <p className="timeline-place">
          Kuppam Engineering College, Chittoor
        </p>

      </div>

    </motion.div>

  </div>

</motion.section>
{/* ================= CERTIFICATIONS ================= */}

<motion.section
  className="certifications-section"
  id="certifications"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.1 }}
  transition={{ duration: 0.7 }}
>

  <div className="certifications-heading">
    <p>CREDENTIALS</p>

    <h2>Certifications</h2>

    <span>
      Certifications and training that strengthen my embedded systems journey.
    </span>
  </div>


  <div className="certificate-showcase">

    {/* ================= PREVIEW ================= */}

    <AnimatePresence mode="wait">

  <motion.div
    key={certificate.image}
    className="certificate-preview"
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.96 }}
    transition={{ duration: 0.3 }}
  >

    <img
      src={certificate.image}
      alt={certificate.title}
    />

  </motion.div>

</AnimatePresence>


    {/* ================= DETAILS ================= */}

    <motion.div
      className="certificate-info"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >

      <span className="certificate-number">
  {certificate.number}
</span>

<h3>
  {certificate.title}
  <br />
  {certificate.subtitle}
</h3>

<p className="certificate-issuer">
  {certificate.issuer}
</p>

<p className="certificate-description">
  {certificate.description}
</p>

      <div className="certificate-meta">

  <span>
    {certificate.date}
  </span>

  <span>
    {certificate.extra}
  </span>

</div>

      <button
        className="certificate-button"
       onClick={() =>
  window.open(
    certificate.image,
    "_blank"
  )
}
      >
        View Certificate ↗
      </button>

    </motion.div>

  </div>


  {/* ================= CERTIFICATE SELECTOR ================= */}

  <div className="certificate-selector">

   <button
  className={`certificate-selector-card ${
    selectedCertificate === 0 ? "active" : ""
  }`}
  onClick={() => setSelectedCertificate(0)}
>
      <span>01</span>

      <div>
        <strong>
          Embedded System Developer
        </strong>

        <small>
          AICTE · EduSkills
        </small>
      </div>

    </button>


    <button
  className={`certificate-selector-card ${
    selectedCertificate === 1 ? "active" : ""
  }`}
  onClick={() => setSelectedCertificate(1)}
>

      <span>02</span>

      <div>
        <strong>
          Embedded System Application & IoT Programming – L1
        </strong>

        <small>
          TARAS Systems & Solutions
        </small>
      </div>

    </button>


    <button
  className={`certificate-selector-card ${
    selectedCertificate === 2 ? "active" : ""
  }`}
  onClick={() => setSelectedCertificate(2)}
>

      <span>03</span>

      <div>
        <strong>
          IIOT Programming & Automation – L2
        </strong>

        <small>
          TARAS Systems & Solutions
        </small>
      </div>

    </button>


    <button
  className={`certificate-selector-card ${
    selectedCertificate === 3 ? "active" : ""
  }`}
  onClick={() => setSelectedCertificate(3)}
>

      <span>04</span>

      <div>
        <strong>
          Altium 365 Design Management
        </strong>

        <small>
          Altium
        </small>
      </div>

    </button>

  </div>

</motion.section>

        {/* ================= GALLERY ================= */}

<motion.section
  className="gallery-section"
  id="gallery"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.1 }}
  transition={{ duration: 0.7 }}
>

  <div className="gallery-heading">

    <p>PROJECT LAB</p>

    <h2>Builds & Experiences</h2>

    <span>
      A visual collection of my hardware projects, demonstrations,
      competitions and embedded systems work.
    </span>

  </div>


  <div className="gallery-grid">

    {galleryItems.map((item, index) => (

      <motion.button
        key={item.image}
        className={`gallery-card gallery-card-${index + 1}`}
        onClick={() => setSelectedGallery(item)}

        initial={{
          opacity: 0,
          y: 30
        }}

        whileInView={{
          opacity: 1,
          y: 0
        }}

        viewport={{
          once: true,
          amount: 0.15
        }}

        transition={{
          duration: 0.5,
          delay: index * 0.05
        }}

        whileHover={{
          y: -6
        }}
      >

        <img
          src={item.image}
          alt={item.title}
        />

        <div className="gallery-overlay">

          <div>

            <span>
              {item.category}
            </span>

            <h3>
              {item.title}
            </h3>

          </div>

          <div className="gallery-arrow">
            ↗
          </div>

        </div>

      </motion.button>

    ))}

  </div>


  {/* ================= IMAGE MODAL ================= */}

  <AnimatePresence>

    {selectedGallery && (

      <motion.div
        className="gallery-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}

        onClick={() => setSelectedGallery(null)}
      >

        <motion.div
          className="gallery-modal-content"

          initial={{
            opacity: 0,
            scale: 0.92
          }}

          animate={{
            opacity: 1,
            scale: 1
          }}

          exit={{
            opacity: 0,
            scale: 0.92
          }}

          transition={{
            duration: 0.25
          }}

          onClick={(event) => event.stopPropagation()}
        >

          <button
            className="gallery-close"
            onClick={() => setSelectedGallery(null)}
          >
            ×
          </button>


          <img
            src={selectedGallery.image}
            alt={selectedGallery.title}
          />


          <div className="gallery-modal-info">

  <span>
    {selectedGallery.category}
  </span>

  <h3>
    {selectedGallery.title}
  </h3>

  <p>
    {selectedGallery.description}
  </p>

</div>

        </motion.div>

      </motion.div>

    )}

  </AnimatePresence>

</motion.section>
        {/* ================= CONTACT ================= */}

<motion.section
  className="contact-section"
  id="contact"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.1 }}
  transition={{ duration: 0.7 }}
>

  <div className="contact-heading">

    <p>LET'S CONNECT</p>

    <h2>Let's Build Something Together</h2>

    <span>
      Open to embedded systems, IoT and robotics opportunities.
    </span>

  </div>


  <div className="contact-layout">

    {/* ================= CONTACT INFO ================= */}
<motion.div
  className="contact-info-panel"
  initial={{ opacity: 0, x: -30 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>

  <span className="contact-panel-label">
    GET IN TOUCH
  </span>

  <h3>
    Have a project or opportunity?
  </h3>

  <p className="contact-intro">
    I'm interested in embedded systems, IoT, firmware,
    robotics and intelligent hardware projects.
  </p>


  {/* EMAIL */}
  <a
    className="contact-detail"
    href="mailto:nandivardhanreddy011@gmail.com"
  >
    <span className="contact-detail-icon">
      ✉
    </span>

    <span>
      <small>Email</small>
      nandivardhanreddy011@gmail.com
    </span>
  </a>


  {/* PHONE */}
  <a
    className="contact-detail"
    href="tel:+919581829772"
  >
    <span className="contact-detail-icon">
      ☎
    </span>

    <span>
      <small>Phone</small>
      +91 9581829772
    </span>
  </a>


  {/* LINKEDIN */}
  <a
    className="contact-detail"
    href="https://www.linkedin.com/in/b-nandivardhan-reddy/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <span className="contact-detail-icon">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M6.94 8.5A1.94 1.94 0 1 0 6.94 4.62a1.94 1.94 0 0 0 0 3.88ZM5.25 9.94h3.38V20H5.25V9.94ZM10.75 9.94H14v1.37h.05c.45-.85 1.56-1.75 3.2-1.75 3.42 0 4.05 2.25 4.05 5.18V20h-3.38v-4.66c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46V20h-3.38V9.94Z"
        />
      </svg>
    </span>

    <span>
      <small>LinkedIn</small>
      B Nandivardhan Reddy
    </span>
  </a>


  {/* GITHUB */}
  <a
    className="contact-detail"
    href="https://github.com/nandivardhan011"
    target="_blank"
    rel="noopener noreferrer"
  >
    <span className="contact-detail-icon">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M12 2C6.48 2 2 6.58 2 12.22c0 4.51 2.87 8.33 6.84 9.68.5.1.68-.22.68-.49v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1.01.07 1.54 1.06 1.54 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.15-4.56-5.08 0-1.12.39-2.03 1.02-2.75-.1-.26-.44-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.9c.85 0 1.7.12 2.5.36 1.91-1.32 2.75-1.05 2.75-1.05.54 1.41.2 2.45.1 2.71.63.72 1.02 1.63 1.02 2.75 0 3.94-2.35 4.81-4.58 5.07.36.32.68.94.68 1.9v2.77c0 .27.18.6.69.49A10.23 10.23 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z"
        />
      </svg>
    </span>

    <span>
      <small>GitHub</small>
      nandivardhan011
    </span>
  </a>


  {/* RESUME */}
  <a
    className="resume-contact-button"
    href="/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    View Resume ↗
  </a>

</motion.div>

    {/* ================= CONTACT FORM ================= */}

    <motion.div
      className="contact-form-panel"
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >

      <span className="contact-panel-label">
        SEND A MESSAGE
      </span>

      <form
        onSubmit={(event) => {
          event.preventDefault()

          const form = event.currentTarget

          const name = form.name.value
          const email = form.email.value
          const message = form.message.value

          const subject = encodeURIComponent(
            `Portfolio Contact from ${name}`
          )

          const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
          )

          window.location.href =
            `mailto:nandivardhanreddy011@gmail.com?subject=${subject}&body=${body}`
        }}
      >

        <label htmlFor="contact-name">
          Name
        </label>

        <input
          id="contact-name"
          name="name"
          type="text"
          placeholder="Your name"
          required
        />


        <label htmlFor="contact-email">
          Email
        </label>

        <input
          id="contact-email"
          name="email"
          type="email"
          placeholder="Your email"
          required
        />


        <label htmlFor="contact-message">
          Message
        </label>

        <textarea
          id="contact-message"
          name="message"
          rows="6"
          placeholder="Tell me about your project or opportunity..."
          required
        ></textarea>


        <button
          type="submit"
          className="contact-submit-button"
        >
          Send Message →
        </button>

      </form>

    </motion.div>

  </div>

</motion.section>

           </main>

      {/* ================= FOOTER ================= */}

      <footer className="site-footer">

        <div className="footer-content">

          <div className="footer-brand">

            <div className="footer-logo">
              <span className="logo-dot"></span>
              NVR
            </div>

            <p>
              B Nandivardhan Reddy
            </p>

            <span>
              Embedded Systems & IoT Engineer
            </span>

          </div>


          <div className="footer-links">

            <a
              href="https://github.com/nandivardhan011"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/b-nandivardhan-reddy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a href="mailto:nandivardhanreddy011@gmail.com">
              Email
            </a>

          </div>

        </div>


        <div className="footer-bottom">

          <span>
            © 2026 B Nandivardhan Reddy
          </span>

          <span>
            Built with React + Framer Motion
          </span>

        </div>

      </footer>

    </div>
  </div>
  )
}

export default App