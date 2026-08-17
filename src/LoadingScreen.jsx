import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import "./LoadingScreen.css"

function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState("Initializing system...")

  useEffect(() => {
    const messages = [
      "Initializing system...",
      "Loading firmware...",
      "Connecting modules...",
      "Checking communication...",
      "System ready ✓"
    ]

    let value = 0

    const interval = setInterval(() => {
      value += 2

      setProgress(value)

      if (value >= 20) {
        setMessage(messages[1])
      }

      if (value >= 40) {
        setMessage(messages[2])
      }

      if (value >= 65) {
        setMessage(messages[3])
      }

      if (value >= 90) {
        setMessage(messages[4])
      }

      if (value >= 100) {
        clearInterval(interval)

        setTimeout(() => {
          onComplete()
        }, 400)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        transition: {
          duration: 0.6,
          ease: "easeInOut"
        }
      }}
    >

      <div className="loading-container">

        {/* Logo */}

        <motion.div
          className="loading-logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          <span className="loading-logo-dot"></span>
          NVR
        </motion.div>


        {/* Title */}

        <motion.div
          className="loading-title"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.6
          }}
        >
          <span>EMBEDDED SYSTEMS</span>
          <span>& IoT</span>
        </motion.div>


        {/* Circuit Animation */}

        <div className="circuit-loader">

          <span className="circuit-node node-1"></span>
          <span className="circuit-node node-2"></span>
          <span className="circuit-node node-3"></span>
          <span className="circuit-node node-4"></span>

          <span className="circuit-line line-1"></span>
          <span className="circuit-line line-2"></span>
          <span className="circuit-line line-3"></span>

          <motion.div
            className="signal"
            animate={{
              x: [0, 180, 360],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>


        {/* Boot Message */}

        <motion.div
          className="loading-message"
          key={message}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
        >
          <span className="terminal-symbol">&gt;</span>
          {message}
        </motion.div>


        {/* Progress */}

        <div className="loading-progress">

          <div className="progress-header">
            <span>SYSTEM BOOT</span>
            <span>{progress}%</span>
          </div>

          <div className="progress-track">

            <motion.div
              className="progress-bar"
              animate={{
                width: `${progress}%`
              }}
              transition={{
                duration: 0.08,
                ease: "linear"
              }}
            />

          </div>

        </div>

      </div>

    </motion.div>
  )
}

export default LoadingScreen