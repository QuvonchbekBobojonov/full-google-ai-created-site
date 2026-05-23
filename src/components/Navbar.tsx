import React, { useEffect, useState } from "react"
import { ShoppingBag } from "lucide-react"

interface NavbarProps {
  scrollToSection: (id: string) => void
  onBuyClick: () => void
}

export default function Navbar({ scrollToSection, onBuyClick }: NavbarProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isScrolled, setIsScrolled] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Determine scrolled styling
      if (currentScrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }

      // Determine auto-hide/reveal state
      if (currentScrollY <= 0) {
        setIsVisible(true)
      } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // Scrolling down, hide navbar
        setIsVisible(false)
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up, show navbar
        setIsVisible(true)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <nav
      id="navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-300 transform ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        isScrolled
          ? "bg-black/90 border-b border-white/10 shadow-md py-4"
          : "bg-black/80 backdrop-blur-xl border-b border-white/5 py-5"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 flex justify-between items-center">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection("hero")
          }}
          className="text-headline-md font-bold text-white scale-95 hover:scale-100 active:scale-95 transition-transform"
        >
          iPhone Pro
        </a>

        {/* Mobile Shopping Bag (opens purchase modal) */}
        <button 
          onClick={onBuyClick}
          className="md:hidden text-white hover:text-gray-300 transition-colors p-1"
          title="Buy Preorder"
        >
          <ShoppingBag size={22} />
        </button>

        {/* Desktop Links (hidden on mobile) */}
        <div className="hidden md:flex gap-10">
          <a
            href="#features"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection("features")
            }}
            className="text-label-md text-[#a1a1aa] hover:text-white transition-colors duration-300 font-semibold"
          >
            Features
          </a>
          <a
            href="#specs"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection("specs")
            }}
            className="text-label-md text-[#a1a1aa] hover:text-white transition-colors duration-300 font-semibold"
          >
            Specs
          </a>
        </div>

        {/* Desktop Buy CTA (hidden on mobile, replaced by bottom bar buy triggers/nav items) */}
        <button
          onClick={onBuyClick}
          className="hidden md:block bg-white text-black font-label-md text-label-md px-6 py-2 rounded-full hover:bg-gray-200 transition-colors duration-300 scale-95 hover:scale-100 active:scale-90 font-semibold cursor-pointer shadow-premium-ambient"
        >
          Sotib olish
        </button>
      </div>
    </nav>
  )
}
