import React, { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Specs from "./components/Specs"
import PurchaseModal from "./components/PurchaseModal"
import MobileBottomNav from "./components/MobileBottomNav"

export default function App() {
  const [accentColor, setAccentColor] = useState<"blue" | "gold">("blue")
  const [isPurchaseOpen, setIsPurchaseOpen] = useState<boolean>(false)

  // Smooth scrolling helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  // Optimized React intersection observer for scroll reveal animation
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal")
    
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) {
      revealElements.forEach((el) => el.classList.add("active"))
      return
    }

    const observerCallback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active")
          observer.unobserve(entry.target) // stop observing once active
        }
      })
    }

    const observerOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    revealElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="bg-black text-white min-h-screen relative antialiased selection:bg-neutral-800 pb-20 md:pb-0 transition-colors duration-500">
      
      {/* Top Navigation Bar with scroll auto-hide */}
      <Navbar 
        scrollToSection={scrollToSection} 
        onBuyClick={() => setIsPurchaseOpen(true)} 
      />

      {/* Main Sections */}
      <main>
        {/* Responsive Hero Section */}
        <Hero 
          scrollToSection={scrollToSection} 
          onBuyClick={() => setIsPurchaseOpen(true)} 
        />

        {/* Features Block (Camera System, A17 Benchmarks, Titanium Variant Selector) */}
        <Features accentColor={accentColor} />

        {/* Technical Specs Block */}
        <Specs />

        {/* Pre-purchase call-to-action block */}
        <section className="py-[128px] bg-black text-center reveal">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-display-lg-mobile md:text-headline-lg font-bold text-white mb-6">
              O'zingizga mosini tanlang
            </h2>
            <p className="text-body-lg text-gray-400 mb-10 leading-relaxed font-normal">
              Narxlar $999 dan boshlanadi. Eski telefoningizni topshirish (trade-in) imkoniyati mavjud.
            </p>
            <button
              onClick={() => setIsPurchaseOpen(true)}
              className="bg-white text-black font-label-md text-label-md px-12 py-5 rounded-full transition-all duration-300 btn-glow text-lg font-bold cursor-pointer shadow-premium-ambient"
            >
              Sotib olish
            </button>
          </div>
        </section>
      </main>

      {/* Premium Footer with proper responsive layouts */}
      <footer className="w-full py-20 border-t border-white/10 bg-[#111] pb-28 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between gap-8 items-center text-center md:text-left">
          
          {/* Logo */}
          <div className="text-headline-md text-white font-bold tracking-tight">
            iPhone Pro
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-8 font-caption text-caption text-gray-400 font-semibold tracking-wide uppercase">
            <a href="#" className="hover:text-white transition-colors duration-300">Yordam / Qo'llab-quvvatlash</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Maxfiylik Siyosati</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Sotuv Shartlari</a>
          </div>

          {/* Copyright */}
          <div className="font-caption text-caption text-gray-500 font-medium">
            © {new Date().getFullYear()} Apple Inc. Barcha huquqlar himoyalangan.
          </div>

        </div>
      </footer>

      {/* Mobile-only Bottom Navigation Bar */}
      <MobileBottomNav scrollToSection={scrollToSection} />

      {/* Preorder Configurator Dialog Modal */}
      <PurchaseModal 
        isOpen={isPurchaseOpen} 
        onClose={() => setIsPurchaseOpen(false)} 
      />

    </div>
  )
}
