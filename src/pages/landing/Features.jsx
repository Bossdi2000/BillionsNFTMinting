"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export default function Features() {
  const [activeFeature, setActiveFeature] = useState(0)
  const [screenSize, setScreenSize] = useState("desktop")

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3)
    }, 3000)

    const checkScreenSize = () => {
      const width = window.innerWidth
      if (width <= 480) {
        setScreenSize("mobile")
      } else if (width <= 768) {
        setScreenSize("tablet")
      } else if (width <= 1024) {
        setScreenSize("laptop")
      } else {
        setScreenSize("desktop")
      }
    }
    checkScreenSize()
    window.addEventListener("resize", checkScreenSize)

    return () => {
      clearInterval(interval)
      window.removeEventListener("resize", checkScreenSize)
    }
  }, [])

  const featuresStyle = {
    padding: screenSize === "mobile" ? "3rem 1rem" : screenSize === "tablet" ? "4rem 1.5rem" : "5rem 2rem",
    paddingBottom: screenSize === "mobile" ? "6rem" : screenSize === "tablet" ? "4rem" : "5rem",
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    color: "white",
  }

  const featuresContainerStyle = {
    maxWidth:
      screenSize === "mobile"
        ? "100%"
        : screenSize === "tablet"
          ? "600px"
          : screenSize === "laptop"
            ? "900px"
            : "1200px",
    margin: "0 auto",
  }

  const featuresTitleStyle = {
    fontSize:
      screenSize === "mobile"
        ? "1.75rem"
        : screenSize === "tablet"
          ? "2.25rem"
          : screenSize === "laptop"
            ? "2.5rem"
            : "3rem",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: screenSize === "mobile" ? "2rem" : "3rem",
    background: "linear-gradient(135deg, #ffffff, #84cc16)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  }

  const featuresGridStyle = {
    display: "grid",
    gridTemplateColumns:
      screenSize === "mobile" ? "1fr" : screenSize === "tablet" ? "1fr" : "repeat(auto-fit, minmax(300px, 1fr))",
    gap: screenSize === "mobile" ? "1.5rem" : screenSize === "tablet" ? "2rem" : "2rem",
  }

  const featureCardStyle = {
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(132, 204, 22, 0.2)",
    borderRadius: screenSize === "mobile" ? "15px" : "20px",
    padding: screenSize === "mobile" ? "1.5rem" : "2rem",
    transition: "all 0.3s ease",
    cursor: "pointer",
  }

  const features = [
    {
      title: "Privacy-First Verification",
      description: "Verify your identity without invasive biometrics. Just your smartphone and government ID.",
      icon: "🔒",
    },
    {
      title: "Global Accessibility",
      description: "Available worldwide via Android app. No geographical restrictions or complex requirements.",
      icon: "🌍",
    },
    {
      title: "POWER Points Rewards",
      description: "Earn rewards for verification, referrals, and participation. Convert to tokens in future airdrops.",
      icon: "⚡",
    },
  ]

  return (
    <section id="features" style={featuresStyle}>
      <div style={featuresContainerStyle}>
        <motion.h2
          style={featuresTitleStyle}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Revolutionary Features
        </motion.h2>
        <div style={featuresGridStyle}>
          {features.map((feature, index) => (
            <motion.div
              key={index}
              style={{
                ...featureCardStyle,
                transform: activeFeature === index ? `scale(${screenSize === "mobile" ? "1.02" : "1.05"})` : "scale(1)",
                borderColor: activeFeature === index ? "#84cc16" : "rgba(132, 204, 22, 0.2)",
              }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: screenSize === "mobile" ? 1.02 : 1.05 }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = "#84cc16"
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = "rgba(132, 204, 22, 0.2)"
              }}
            >
              <motion.div
                style={{ fontSize: screenSize === "mobile" ? "2.5rem" : "3rem", marginBottom: "1rem" }}
                whileHover={{ rotate: screenSize === "mobile" ? 180 : 360 }}
                transition={{ duration: 0.5 }}
              >
                {feature.icon}
              </motion.div>
              <h3
                style={{
                  fontSize: screenSize === "mobile" ? "1.25rem" : "1.5rem",
                  marginBottom: "1rem",
                  color: "#84cc16",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  color: "#cbd5e1",
                  lineHeight: "1.6",
                  fontSize: screenSize === "mobile" ? "0.9rem" : "1rem",
                }}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
