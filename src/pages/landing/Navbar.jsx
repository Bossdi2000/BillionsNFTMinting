"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export default function Navbar() {
  const [screenSize, setScreenSize] = useState("desktop")
  const [activeTab, setActiveTab] = useState("about")

  useEffect(() => {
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

  const handleNavClick = (tab, href) => {
    setActiveTab(tab)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const bottomNavStyle = {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: "rgba(0, 0, 0, 0.95)",
    backdropFilter: "blur(20px)",
    borderTop: "1px solid rgba(0, 212, 170, 0.3)",
    padding: screenSize === "mobile" ? "0.25rem 0.5rem 0.5rem" : "0.5rem 1rem 0.75rem",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    boxShadow: "0 -5px 30px rgba(0, 0, 0, 0.3)",
  }

  const navButtonStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.0625rem",
    color: "#FFFFFF",
    textDecoration: "none",
    fontSize: screenSize === "mobile" ? "0.5rem" : "0.625rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    padding: screenSize === "mobile" ? "0.125rem 0.25rem" : "0.25rem 0.5rem",
    borderRadius: "6px",
    minWidth: screenSize === "mobile" ? "35px" : "50px",
    textAlign: "center",
    border: "none",
    background: "transparent",
  }

  const activeNavButtonStyle = {
    ...navButtonStyle,
    background: "linear-gradient(135deg, #00D4AA, #00E5B8)",
    color: "#000000",
  }

  const iconStyle = {
    fontSize: screenSize === "mobile" ? "0.875rem" : "1rem",
    marginBottom: "0.03125rem",
  }

  return (
    <nav style={bottomNavStyle}>
      <motion.button
        onClick={() => handleNavClick("about", "#about")}
        style={activeTab === "about" ? activeNavButtonStyle : navButtonStyle}
        whileHover={{
          scale: 1.1,
          backgroundColor: "#00D4AA", // Updated hover color to turquoise brand color
          color: "#000000",
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <span style={iconStyle}>🏠</span>
        About
      </motion.button>
      <motion.button
        onClick={() => handleNavClick("mint", "#mint")}
        style={activeTab === "mint" ? activeNavButtonStyle : navButtonStyle}
        whileHover={{
          scale: 1.1,
          backgroundColor: "#00D4AA", // Updated hover color to turquoise brand color
          color: "#000000",
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <span style={iconStyle}>🪙</span>
        Mint
      </motion.button>
      <motion.button
        onClick={() => handleNavClick("explore", "#explore")}
        style={activeTab === "explore" ? activeNavButtonStyle : navButtonStyle}
        whileHover={{
          scale: 1.1,
          backgroundColor: "#00D4AA", // Updated hover color to turquoise brand color
          color: "#000000",
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <span style={iconStyle}>🔍</span>
        Explore
      </motion.button>
    </nav>
  )
}
