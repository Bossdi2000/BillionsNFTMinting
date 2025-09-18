"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [screenSize, setScreenSize] = useState("desktop")

  useEffect(() => {
    setIsVisible(true)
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
    return () => window.removeEventListener("resize", checkScreenSize)
  }, [])

  const heroStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: screenSize === "mobile" ? "5rem" : "6rem",
    paddingBottom: "6rem", // Space for bottom navigation
    paddingLeft: screenSize === "mobile" ? "1rem" : screenSize === "tablet" ? "1.5rem" : "2rem",
    paddingRight: screenSize === "mobile" ? "1rem" : screenSize === "tablet" ? "1.5rem" : "2rem",
    background: "linear-gradient(135deg, #00D4AA 0%, #00E5B8 50%, #00F5C8 100%)",
    position: "relative",
    overflow: "hidden",
  }

  const heroContainerStyle = {
    maxWidth:
      screenSize === "mobile"
        ? "100%"
        : screenSize === "tablet"
          ? "600px"
          : screenSize === "laptop"
            ? "900px"
            : "1200px",
    width: "100%",
    display: screenSize === "mobile" || screenSize === "tablet" ? "flex" : "grid",
    flexDirection: screenSize === "mobile" || screenSize === "tablet" ? "column" : "row",
    gridTemplateColumns: screenSize === "mobile" || screenSize === "tablet" ? "1fr" : "1fr 1fr",
    gap: screenSize === "mobile" ? "2rem" : screenSize === "tablet" ? "3rem" : "4rem",
    alignItems: "center",
  }

  const heroContentStyle = {
    textAlign: screenSize === "mobile" || screenSize === "tablet" ? "center" : "left",
    order: screenSize === "mobile" || screenSize === "tablet" ? 1 : 0,
  }

  const heroTitleStyle = {
    fontSize:
      screenSize === "mobile"
        ? "1.5rem"
        : screenSize === "tablet"
          ? "2rem"
          : screenSize === "laptop"
            ? "2.5rem"
            : "3rem",
    fontWeight: "bold",
    marginBottom: "1rem",
    background: "linear-gradient(135deg, #0066FF, #00D4AA, #FFFFFF)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    lineHeight: "1.1",
  }

  const heroSubtitleStyle = {
    fontSize: screenSize === "mobile" ? "0.875rem" : screenSize === "tablet" ? "1rem" : "1.125rem",
    color: "#FFFFFF",
    marginBottom: "1.5rem",
    lineHeight: "1.6",
  }

  const buttonContainerStyle = {
    display: "flex",
    flexDirection: screenSize === "mobile" ? "column" : "row",
    gap: screenSize === "mobile" ? "1rem" : "1rem",
    justifyContent: screenSize === "mobile" || screenSize === "tablet" ? "center" : "flex-start",
  }

  const ctaButtonStyle = {
    background: "linear-gradient(135deg, #0066FF, #0052CC)",
    color: "white",
    border: "none",
    padding: screenSize === "mobile" ? "0.75rem 1.25rem" : "0.875rem 1.75rem",
    fontSize: screenSize === "mobile" ? "0.875rem" : "1rem",
    fontWeight: "600",
    borderRadius: "50px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 10px 30px rgba(0, 102, 255, 0.3)",
    width: screenSize === "mobile" ? "100%" : "auto",
  }

  const secondaryButtonStyle = {
    background: "transparent",
    color: "#FFFFFF",
    border: "2px solid #FFFFFF",
    padding: screenSize === "mobile" ? "0.75rem 1.25rem" : "0.875rem 1.75rem",
    fontSize: screenSize === "mobile" ? "0.875rem" : "1rem",
    fontWeight: "600",
    borderRadius: "50px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    width: screenSize === "mobile" ? "100%" : "auto",
  }

  const nftGalleryStyle = {
    display: "grid",
    gridTemplateColumns: screenSize === "mobile" ? "1fr 1fr" : screenSize === "tablet" ? "repeat(2, 1fr)" : "1fr 1fr",
    gap: screenSize === "mobile" ? "0.75rem" : screenSize === "tablet" ? "1rem" : "1rem",
    order: screenSize === "mobile" || screenSize === "tablet" ? 2 : 0,
    maxWidth: screenSize === "mobile" ? "300px" : screenSize === "tablet" ? "400px" : "100%",
    margin: screenSize === "mobile" || screenSize === "tablet" ? "0 auto" : "0",
  }

  const nftImageStyle = {
    width: "100%",
    height: screenSize === "mobile" ? "100px" : screenSize === "tablet" ? "120px" : "160px",
    borderRadius: screenSize === "mobile" ? "12px" : "16px",
    background: "linear-gradient(135deg, #0066FF, #00D4AA)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: screenSize === "mobile" ? "0.75rem" : screenSize === "tablet" ? "0.875rem" : "1rem",
    fontWeight: "600",
    boxShadow: "0 10px 30px rgba(0, 102, 255, 0.2)",
    transition: "all 0.3s ease",
  }

  return (
    <section id="home" style={heroStyle}>
      <div style={heroContainerStyle}>
        <motion.div
          style={heroContentStyle}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            style={heroTitleStyle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            The Future of Digital Identity
          </motion.h1>
          <motion.p
            style={heroSubtitleStyle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            The first global verification network for humans and AI. Privacy-first, borderless, and rewarding. Join
            billions of verified users in building a safer digital world.
          </motion.p>
          <motion.div
            style={buttonContainerStyle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button
              style={ctaButtonStyle}
              onMouseOver={(e) => {
                e.target.style.transform = "translateY(-2px)"
                e.target.style.boxShadow = "0 15px 40px rgba(0, 102, 255, 0.4)"
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)"
                e.target.style.boxShadow = "0 10px 30px rgba(0, 102, 255, 0.3)"
              }}
            >
              Start Minting NFTs
            </button>
            <button
              style={secondaryButtonStyle}
              onMouseOver={(e) => {
                e.target.style.background = "#FFFFFF"
                e.target.style.color = "#0066FF"
              }}
              onMouseOut={(e) => {
                e.target.style.background = "transparent"
                e.target.style.color = "#FFFFFF"
              }}
            >
              Learn More
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          style={nftGalleryStyle}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {[1, 2, 3, 4].map((index) => (
            <motion.div
              key={index}
              style={nftImageStyle}
              whileHover={{ scale: screenSize === "mobile" ? 1.02 : 1.05, rotate: screenSize === "mobile" ? 1 : 2 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            >
              <img
                 src="/Start.jpg"
                alt={`NFT Showcase ${index}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: screenSize === "mobile" ? "12px" : "16px",
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
