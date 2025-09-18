"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export default function Footer() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const footerStyle = {
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white",
    padding: isMobile ? "2rem 1rem 1rem" : "3rem 2rem 2rem",
  }

  const containerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
  }

  const logoStyle = {
    fontSize: isMobile ? "1.3rem" : "1.5rem",
    fontWeight: "bold",
    background: "linear-gradient(135deg, #00D4AA, #0066FF)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    marginBottom: "1rem",
  }

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr 1fr 1fr",
    gap: isMobile ? "2rem" : "3rem",
    marginBottom: "2rem",
  }

  const sectionStyle = {
    textAlign: isMobile ? "center" : "left",
  }

  const sectionTitleStyle = {
    fontSize: isMobile ? "1rem" : "1.1rem",
    fontWeight: "600",
    color: "#00D4AA",
    marginBottom: "1rem",
  }

  const linkStyle = {
    color: "#94a3b8",
    textDecoration: "none",
    fontSize: isMobile ? "0.9rem" : "1rem",
    display: "block",
    marginBottom: "0.5rem",
    transition: "color 0.3s ease",
  }

  const socialStyle = {
    display: "flex",
    gap: "1rem",
    justifyContent: isMobile ? "center" : "flex-start",
    marginTop: "1rem",
  }

  const socialIconStyle = {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #00D4AA, #0066FF)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    textDecoration: "none",
    fontSize: "1.2rem",
  }

  const bottomStyle = {
    paddingTop: "2rem",
    borderTop: "1px solid rgba(0, 212, 170, 0.2)",
    textAlign: "center",
    color: "#64748b",
    fontSize: isMobile ? "0.8rem" : "0.9rem",
  }

  return (
    <footer style={footerStyle}>
      <motion.div
        style={containerStyle}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div style={gridStyle}>
          <div style={sectionStyle}>
            <div style={logoStyle}>Billions Network</div>
            <p style={{ color: "#94a3b8", marginBottom: "1rem", fontSize: isMobile ? "0.9rem" : "1rem" }}>
              Building the future of authentic digital identity verification and NFT minting.
            </p>
            <div style={socialStyle}>
              <motion.a href="#" style={socialIconStyle} whileHover={{ scale: 1.1 }}>
                𝕏
              </motion.a>
              <motion.a href="#" style={socialIconStyle} whileHover={{ scale: 1.1 }}>
                📘
              </motion.a>
              <motion.a href="#" style={socialIconStyle} whileHover={{ scale: 1.1 }}>
                📷
              </motion.a>
              <motion.a href="#" style={socialIconStyle} whileHover={{ scale: 1.1 }}>
                💬
              </motion.a>
            </div>
          </div>

          <div style={sectionStyle}>
            <h4 style={sectionTitleStyle}>Platform</h4>
            <a href="#" style={linkStyle}>
              Mint NFTs
            </a>
            <a href="#" style={linkStyle}>
              Explore
            </a>
            <a href="#" style={linkStyle}>
              Verify Identity
            </a>
            <a href="#" style={linkStyle}>
              Marketplace
            </a>
          </div>

          <div style={sectionStyle}>
            <h4 style={sectionTitleStyle}>Resources</h4>
            <a href="#" style={linkStyle}>
              Documentation
            </a>
            <a href="#" style={linkStyle}>
              API
            </a>
            <a href="#" style={linkStyle}>
              Help Center
            </a>
            <a href="#" style={linkStyle}>
              Blog
            </a>
          </div>

          <div style={sectionStyle}>
            <h4 style={sectionTitleStyle}>Company</h4>
            <a href="#" style={linkStyle}>
              About Us
            </a>
            <a href="#" style={linkStyle}>
              Careers
            </a>
            <a href="#" style={linkStyle}>
              Privacy Policy
            </a>
            <a href="#" style={linkStyle}>
              Terms of Service
            </a>
          </div>
        </div>

        <div style={bottomStyle}>
          <p>© 2024 Billions Network. All rights reserved. | Empowering authentic digital ownership.</p>
        </div>
      </motion.div>
    </footer>
  )
}
