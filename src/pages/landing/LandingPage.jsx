"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import TopNavbar from "./Top-Navbar"
import Navbar from "./Navbar"
import HeroSection from "./HeroSection"
import Features from "./Features"
import Footer from "./footer"

export default function LandingPage() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 4000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <AnimatePresence mode="wait">
        {showSplash ? (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 50,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #00D4AA 0%, #00B894 40%, #1e3a8a 100%)', // Updated gradient
              width: '100vw',
              height: '100vh'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                  delay: 0.3,
                }}
                style={{ marginBottom: '0.25rem' }}
              >
                <motion.img
                  src="/Start.jpg"
                  alt="Billions Network"
                  style={{
                    width: '10rem',
                    height: '10rem',
                    borderRadius: '9999px',
                    objectFit: 'cover',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                    border: '2px solid #ffffff',
                  }}
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(255, 255, 255, 0.3)",
                      "0 0 40px rgba(255, 255, 255, 0.5)",
                      "0 0 20px rgba(255, 255, 255, 0.3)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                style={{ textAlign: 'center' }}
              >
                <h1 style={{
                  fontSize: '2.25rem',
                  fontWeight: '700',
                  color: '#1e3a8a',
                  letterSpacing: '0.05em',
                  '@media (min-width: 768px)': { fontSize: '3.75rem' }
                }}>
                  BILLIONS NETWORK
                </h1>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <TopNavbar />
            <Navbar />
            <HeroSection />
            <Features />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}