"use client"

import { useState, useEffect } from "react"

export default function TopNavbar() {
  const [screenSize, setScreenSize] = useState("desktop")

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

  const topNavStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: "rgba(0, 0, 0, 0.95)",
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(0, 212, 170, 0.3)",
    padding: screenSize === "mobile" ? "1rem" : "1rem 2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 5px 30px rgba(0, 0, 0, 0.3)",
  }

  const logoContainerStyle = {
    display: "flex",
    alignItems: "center",
    gap: screenSize === "mobile" ? "0.5rem" : "0.75rem",
  }

  const logoStyle = {
    width: screenSize === "mobile" ? "32px" : "40px",
    height: screenSize === "mobile" ? "32px" : "40px",
    background: "linear-gradient(135deg, #0066FF, #00D4AA)",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: screenSize === "mobile" ? "1rem" : "1.25rem",
    fontWeight: "bold",
    color: "white",
  }

  const brandTextStyle = {
    fontSize: screenSize === "mobile" ? "1.125rem" : "1.25rem",
    fontWeight: "700",
    background: "linear-gradient(135deg, #00D4AA, #00E5B8)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  }

  const statusIndicatorStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    color: "#00D4AA",
    fontSize: screenSize === "mobile" ? "0.75rem" : "0.875rem",
    fontWeight: "600",
  }

  const onlineIndicatorStyle = {
    width: "8px",
    height: "8px",
    background: "#00D4AA",
    borderRadius: "50%",
    animation: "pulse 2s infinite",
  }

  return (
    <>
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
      <nav style={topNavStyle}>
        <div style={logoContainerStyle}>
          <div style={logoStyle}>BN</div>
          <span style={brandTextStyle}>The Billions Network</span>
        </div>

        <div style={statusIndicatorStyle}>
          <div style={onlineIndicatorStyle}></div>
          <span>{screenSize === "mobile" ? "Live" : "Network Live"}</span>
        </div>
      </nav>
    </>
  )
}
