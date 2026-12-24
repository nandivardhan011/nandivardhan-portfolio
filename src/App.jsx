import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./App.css";

const featuredProject = {
  number: "FEATURED", name: "Multi-Sensor Autonomous Inspection Rover",
  type: "Capstone · Robotics · Embedded Systems",
  summary: "A multi-sensor mobile inspection platform concept for hazardous, industrial and disaster environments.",
  details: "The capstone work explores an ESP32-based mobile platform integrating environmental sensing, inertial measurements, servo-mounted ultrasonic scanning and an ESP32-CAM for experimental visual detection. The intended dashboard brings sensor observations together. Features are presented as a developing project concept rather than a completed autonomous system.",
  stack: ["ESP32", "ESP32-CAM", "Ultrasonic", "IMU", "MQ-2", "IoT Dashboard"],
  image: null, visualLabel: "AUTONOMOUS INSPECTION", link: "https://github.com/nandivardhan011"
};

const projects = [
  {
    number: "01", name: "QNX-Based Emergency Braking System",
    type: "QNX · Raspberry Pi · Safety systems",
    summary: "An emergency-braking system concept developed in the QNX-eHACK track.",
    details: "The project explored a safety-controller architecture using QNX and Raspberry Pi, with separate braking-control and time-to-collision processing components. The portfolio describes the hackathon prototype work without claiming production-grade autonomous braking.",
    stack: ["QNX SDP 8.0", "Raspberry Pi 4", "C", "Safety controller"],
    image: null, visualLabel: "QNX SAFETY CONTROLLER", link: "https://github.com/nandivardhan011"
  },
  {
    number: "02", name: "Vehicle-to-Vehicle Communication System",
    type: "Wireless communication · ESP32",
    summary: "An ESP32 prototype for exchanging vehicle safety information and generating proximity alerts.",
    details: "The system uses ESP-NOW communication between two ESP32-based vehicle nodes. Distance sensing and local indicators support a prototype for collision warnings and emergency alerts.",
    stack: ["ESP32", "ESP-NOW", "Ultrasonic", "OLED", "Embedded C"],
    image: "/gallery-v2v-cars.jpg", link: "https://github.com/nandivardhan011/V2V-Communication-System"
  },
  {
    number: "03", name: "AI-Enabled Smart Battery Swapping Hub",
    type: "Embedded IoT · EV systems",
    summary: "A battery swapping prototype exploring user authentication, electrical monitoring and cloud-connected records.",
    details: "The project explores RFID-based access, INA219 voltage/current monitoring, ESP32 control and Firebase synchronization. TinyML-based battery health prediction was part of the earlier design; it should not be interpreted as a fully deployed prediction feature.",
    stack: ["ESP32", "STM32", "RFID", "INA219", "Firebase", "TinyML"],
    image: "/gallery-battery-hub.jpg", link: "https://github.com/nandivardhan011/AI-Enabled-Battery-Swapping-Hub-Using-ESP32"
  },
  {
    number: "04", name: "IoT-Based Earthquake Monitoring System",
    type: "Embedded monitoring · IoT",
    summary: "A sensor-based prototype for observing unusual vibration and displaying local monitoring information.",
    details: "The prototype uses an MPU6050 motion sensor with an ESP32 and OLED display to observe motion and present monitoring information.",
    stack: ["ESP32", "MPU6050", "OLED", "Embedded C"],
    image: "/gallery-hardware-earthquack-prototype.jpg", link: "https://github.com/nandivardhan011/Earthquake-Detection-System-using-ESP32"
  }
];

const skillGroups = [
  { title: "Programming", items: ["C", "Embedded C", "Python (Basic)"] },
  { title: "Microcontrollers & boards", items: ["ESP32 / ESP8266", "STM32", "Arduino", "Raspberry Pi", "LPC2148"] },
  { title: "Communication & interfaces", items: ["UART", "I²C", "SPI", "CAN Bus", "PWM", "ESP-NOW"] },
  { title: "Development tools", items: ["STM32CubeIDE", "Keil uVision", "Arduino IDE", "EasyEDA", "Git & GitHub"] },
  { title: "IoT & connectivity", items: ["Firebase", "MQTT", "Wi-Fi", "Wireless sensor integration"] },
  { title: "Areas of interest", items: ["Firmware development", "Robotics", "PCB prototyping", "Real-time systems"] }
];

const certificates = [
  { title: "Embedded System Developer", issuer: "AICTE · EduSkills · Microchip", date: "April – June 2025", detail: "10-week virtual internship", image: "/certificate-internship.jpg" },
  { title: "Embedded System Application and IoT Programming – L1", issuer: "TARAS Systems & Solutions", date: "April 11–13, 2025", detail: "L1 training", image: "/certificate-taras-l1.jpg" },
  { title: "IIOT Programming & Automation – L2", issuer: "TARAS Systems & Solutions", date: "October 24–26, 2025", detail: "L2 training", image: "/certificate-taras-l2.jpg" },
  { title: "Altium 365 Design Management", issuer: "Altium", date: "March 18, 2025", detail: "Program of study and assessment", image: "/certificate-altium.jpg" }
];

const gallery = [
  { image: "/gallery-battery-hub.jpg", title: "Battery swapping hub", caption: "Embedded EV project" },
  { image: "/gallery-v2v-cars.jpg", title: "V2V prototype", caption: "Wireless vehicle communication" },
  { image: "/gallery-v2v-demo.jpg", title: "Project demonstration", caption: "V2V system showcase" },
  { image: "/gallery-pet-feeder.jpg", title: "Automatic pet feeder", caption: "ESP8266 IoT project" },
  { image: "/gallery-hardware-earthquack-prototype.jpg", title: "Hardware prototype", caption: "Embedded monitoring" },
  { image: "/gallery-technosummit.jpg", title: "TechnoSummit 2025", caption: "SDG Innovation Challenge" },
  { image: "/gallery-team-technosummit.jpg", title: "Team demonstration", caption: "Project presentation" },
  { image: "/gallery-ectf.jpg", title: "MITRE eCTF 2026", caption: "Embedded security competition" }
];

function SectionHeading({ eyebrow, title, text }) {
  return <motion.div className="section-heading" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</motion.div>;
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [activeCertificate, setActiveCertificate] = useState(0);

  useEffect(() => {
    const loadingTimer = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(loadingTimer);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveProject(null);
        setActiveImage(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <AnimatePresence>{isLoading && <motion.div className="portfolio-loader" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}><div className="loader-inner"><span className="loader-monogram">N<span>.</span></span><p>BOOTING PORTFOLIO<span className="loader-dots">...</span></p><div className="loader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.25, ease: "easeInOut" }} /></div><small>HARDWARE · FIRMWARE · IDEAS</small></div></motion.div>}</AnimatePresence>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Nandivardhan Reddy home"><span className="brand-mark">N<span>.</span></span><span className="brand-name">NANDIVARDHAN <small>REDDY</small></span></a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span></span><span></span><span></span></button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {[["Home","home"],["About","about"],["Skills","skills"],["Projects","projects"],["Journey","journey"],["Contact","contact"]].map(([label,id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
        <a className="header-resume" href="/resume.pdf" target="_blank" rel="noreferrer">Resume <span>↗</span></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="availability" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}><span className="availability-dot"></span> OPEN TO EMBEDDED & FIRMWARE OPPORTUNITIES</motion.div>
            <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .1 }}>ELECTRONICS • FIRMWARE • CONNECTED SYSTEMS</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: .65 }}>Engineering ideas<br /><span>into real systems.</span></motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}>I’m <strong>B. Nandivardhan Reddy</strong>, an Electronics & Communication Engineering student specializing in Embedded Systems and IoT. I build microcontroller-based prototypes, connect sensors and firmware, and explore practical solutions in robotics and intelligent hardware.</motion.p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore projects <span>↗</span></a><a className="button button-ghost" href="/resume.pdf" target="_blank" rel="noreferrer">Download résumé <span>↓</span></a></div>
            <div className="hero-links"><a href="https://github.com/nandivardhan011" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/b-nandivardhan-reddy/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .2 }}>
            <div className="visual-grid"></div><div className="visual-ring ring-one"></div><div className="visual-ring ring-two"></div>
            <div className="hero-photo-frame"><img src="/profile.png" alt="Portrait of B. Nandivardhan Reddy" /></div>
            <div className="visual-chip chip-top"><span>01 / 04</span><strong>EMBEDDED<br />SYSTEMS</strong></div>
            <div className="visual-chip chip-bottom"><span className="chip-pulse"></span><strong>BUILD · TEST · ITERATE</strong></div>
            <div className="visual-cross cross-one">+</div><div className="visual-cross cross-two">+</div>
          </motion.div>
          <div className="hero-meta"><span>BASED IN INDIA</span><span>ECE · EMBEDDED SYSTEMS & IoT</span><span>GRADUATING 2027</span></div>
        </section>

        <section className="intro-strip"><div className="section-wrap intro-grid"><div><span className="eyebrow">HOW I APPROACH ENGINEERING</span><h2>Curiosity on the bench.<br />Clarity in the system.</h2></div><p>I enjoy working across the hardware–software boundary: understanding a system, selecting components, writing firmware, integrating sensors and making the result observable and testable.</p><div className="intro-stat"><strong>08.45</strong><span>CGPA</span></div></div></section>
        <div className="discipline-ribbon" aria-label="Engineering disciplines"><div className="ribbon-track"><span>EMBEDDED SYSTEMS</span><i>✳</i><span>FIRMWARE DEVELOPMENT</span><i>✳</i><span>ROBOTICS</span><i>✳</i><span>IoT & CONNECTED DEVICES</span><i>✳</i><span>PCB PROTOTYPING</span><i>✳</i><span>EMBEDDED SYSTEMS</span><i>✳</i><span>FIRMWARE DEVELOPMENT</span><i>✳</i><span>ROBOTICS</span><i>✳</i><span>IoT & CONNECTED DEVICES</span><i>✳</i><span>PCB PROTOTYPING</span><i>✳</i></div></div>

        <section className="content-section section-wrap" id="about">
          <SectionHeading eyebrow="01 / ABOUT" title="A little about my work" text="An engineer-in-training focused on practical embedded development." />
          <div className="about-grid">
            <div className="about-main"><p className="lead">I’m pursuing Electronics and Communication Engineering with a specialization in Embedded Systems and IoT.</p><p>My interests include firmware development, microcontrollers, peripheral interfacing, wireless communication, PCB prototyping and robotics. Through academic and personal projects, I’ve worked with ESP32 and STM32 platforms, sensors, displays and connected dashboards.</p><p>I value hands-on experimentation, clear system architecture and learning by building. I’m currently looking for opportunities to contribute to embedded software, firmware, IoT or robotics teams.</p></div>
            <aside className="about-facts"><div><span>EDUCATION</span><strong>B.Tech · ECE</strong><small>KL Deemed to be University</small></div><div><span>FOCUS</span><strong>Embedded Systems & IoT</strong><small>Firmware · Sensors · Robotics</small></div><div><span>ACADEMIC STATUS</span><strong>2027 graduate</strong><small>CGPA: 8.45</small></div></aside>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-wrap"><SectionHeading eyebrow="02 / TECHNICAL TOOLKIT" title="Tools of the trade" text="A practical toolkit spanning microcontrollers, interfaces and connected devices." />
            <div className="skills-grid">{skillGroups.map((group, index) => <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.article>)}</div>
          </div>
        </section>

        <section className="content-section section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects built by doing" text="A featured capstone project and four selected engineering projects." />
          <motion.article className="featured-project" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: .55 }}>
            <div className="featured-visual"><div className="project-concept"><span>FEATURED CAPSTONE</span><strong>{featuredProject.visualLabel}</strong><i>ROBOTICS · SENSING · INSPECTION</i></div></div>
            <div className="featured-copy"><span className="eyebrow">FEATURED PROJECT · {featuredProject.type}</span><h3>{featuredProject.name}</h3><p>{featuredProject.summary}</p><div className="project-tags">{featuredProject.stack.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div><button type="button" className="text-link" onClick={() => setActiveProject(featuredProject)}>Explore featured project ↗</button></div>
          </motion.article>
          <div className="projects-grid">{projects.map((project, index) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 2) * .07 }}><button className="project-image" type="button" onClick={() => setActiveProject(project)} aria-label={`View ${project.name} details`}>{project.image ? <img src={project.image} alt="" loading="lazy" /> : <div className="project-concept"><span>ENGINEERING NOTE</span><strong>{project.visualLabel}</strong><i>EMBEDDED · SENSING · CONTROL</i></div>}<span className="image-open">VIEW DETAILS ↗</span></button><div className="project-body"><div className="project-meta"><span>{project.number}</span><span>{project.type}</span></div><h3>{project.name}</h3><p>{project.summary}</p><div className="project-footer"><div className="project-tags">{project.stack.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}</div><button type="button" className="text-link" onClick={() => setActiveProject(project)}>Details ↗</button></div></div></motion.article>)}</div>
          <div className="projects-gallery" id="gallery"><div className="gallery-heading"><div><span className="eyebrow">PROJECT GALLERY</span><h3>Builds & experiences</h3></div><p>Prototype photographs, demonstrations and event moments.</p></div><div className="gallery-grid">{gallery.map((item, index) => <motion.button type="button" className="gallery-item" key={item.image} onClick={() => setActiveImage(item)} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 4) * .04 }}><img src={item.image} alt={item.title} loading="lazy" /><span><strong>{item.title}</strong><small>{item.caption}</small></span></motion.button>)}</div></div>
        </section>

        <section className="content-section journey-section" id="journey">
          <div className="section-wrap"><SectionHeading eyebrow="04 / JOURNEY" title="Education & milestones" text="A timeline of learning, projects and technical exposure." />
            <div className="timeline">
              <article className="timeline-item"><span className="timeline-date">2024 — 2027</span><div><h3>B.Tech · Electronics & Communication Engineering</h3><p>KL Deemed to be University · Specialization in Embedded Systems and IoT · CGPA 8.45</p></div></article>
              <article className="timeline-item"><span className="timeline-date">2026</span><div><h3>QNX-eHACK · National-level participation</h3><p>Participated in the QNX training and hackathon track, developing an emergency-braking system concept using QNX and Raspberry Pi.</p></div></article>
              <article className="timeline-item"><span className="timeline-date">2026</span><div><h3>MITRE eCTF 2026</h3><p>Participation in an embedded security competition.</p></div></article>
              <article className="timeline-item"><span className="timeline-date">2025</span><div><h3>SDG Innovation Challenge · TechnoSummit</h3><p>Presented an AI-enabled battery swapping hub concept at TechnoSummit 2025, Sathyabama Institute of Science and Technology.</p></div></article>
              <article className="timeline-item"><span className="timeline-date">JAN — JUN 2024</span><div><h3>Junior Quality Inspector</h3><p>SMILE Electronics Limited · Bengaluru</p><p>PCB assembly inspection, visual quality checks, functional testing and defect/rework coordination.</p></div></article>
              <article className="timeline-item"><span className="timeline-date">2021 — 2024</span><div><h3>Diploma · Electronics & Communication Engineering</h3><p>Kuppam Engineering College</p></div></article>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="credentials">
          <SectionHeading eyebrow="05 / CREDENTIALS" title="Training & certifications" text="Selected formal learning and technical training." />
          <div className="credential-layout"><div className="credential-list">{certificates.map((cert, index) => <button type="button" key={cert.title} className={activeCertificate === index ? "credential-item active" : "credential-item"} onClick={() => setActiveCertificate(index)}><span>0{index + 1}</span><div><strong>{cert.title}</strong><small>{cert.issuer} · {cert.date}</small></div><b>↗</b></button>)}</div><div className="credential-preview"><img src={certificates[activeCertificate].image} alt={certificates[activeCertificate].title} loading="lazy" /><div><strong>{certificates[activeCertificate].issuer}</strong><span>{certificates[activeCertificate].detail}</span><a href={certificates[activeCertificate].image} target="_blank" rel="noreferrer">View certificate ↗</a></div></div></div>
        </section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div><span className="eyebrow">07 / GET IN TOUCH</span><h2>Let’s build something<br /><span>that works in the real world.</span></h2><p>Interested in embedded software, firmware, IoT or robotics opportunities? I’d be glad to connect.</p></div><div className="contact-actions"><a className="button button-primary" href="mailto:nandivardhanreddy011@gmail.com">Email me ↗</a><a className="contact-line" href="tel:+919581829772">Phone <span>↗</span></a><a className="contact-line" href="mailto:nandivardhanreddy011@gmail.com">Email <span>↗</span></a><a className="contact-line" href="https://github.com/nandivardhan011" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a className="contact-line" href="https://www.linkedin.com/in/b-nandivardhan-reddy/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></div></div></section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">N<span>.</span></span><span className="brand-name">NANDIVARDHAN <small>REDDY</small></span></a><span>Designed with curiosity. Built with engineering.</span><span>© {new Date().getFullYear()} B. Nandivardhan Reddy</span></div></footer>

      <AnimatePresence>{activeProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18 }} onClick={event => event.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project details">×</button><span className="eyebrow">{activeProject.number} / {activeProject.type}</span><h2 id="project-modal-title">{activeProject.name}</h2><p>{activeProject.details}</p><div className="modal-tags">{activeProject.stack.map(tag => <span key={tag}>{tag}</span>)}</div><a className="button button-primary" href={activeProject.link} target="_blank" rel="noreferrer">Explore repository ↗</a></motion.div></motion.div>}</AnimatePresence>
      <AnimatePresence>{activeImage && <motion.div className="modal-backdrop image-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveImage(null)}><motion.div className="image-modal" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} onClick={event => event.stopPropagation()}><button className="modal-close" onClick={() => setActiveImage(null)} aria-label="Close image">×</button><img src={activeImage.image} alt={activeImage.title} /><div><strong>{activeImage.title}</strong><span>{activeImage.caption}</span></div></motion.div></motion.div>}</AnimatePresence>
    </div>
  );
}

export default App;
