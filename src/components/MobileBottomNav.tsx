import React from "react"

interface MobileBottomNavProps {
  scrollToSection: (id: string) => void
}

export default function MobileBottomNav({ scrollToSection }: MobileBottomNavProps) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 w-full bg-neutral-950/90 dark:bg-black/90 backdrop-blur-xl border-t border-white/10 z-50 py-3.5 flex justify-around items-center shadow-2xl">
      {/* Home Link */}
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault()
          scrollToSection("hero")
        }}
        className="flex flex-col items-center text-white scale-95 hover:scale-100 active:scale-90 transition-all"
      >
        <span className="material-symbols-outlined text-2xl mb-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
          home
        </span>
        <span className="text-[10px] font-bold tracking-wide uppercase text-gray-300">Home</span>
      </a>

      {/* Features Link */}
      <a
        href="#features"
        onClick={(e) => {
          e.preventDefault()
          scrollToSection("features")
        }}
        className="flex flex-col items-center text-gray-400 hover:text-white scale-95 hover:scale-100 active:scale-90 transition-all"
      >
        <span className="material-symbols-outlined text-2xl mb-0.5" style={{ fontVariationSettings: "'FILL' 0" }}>
          star
        </span>
        <span className="text-[10px] font-bold tracking-wide uppercase text-gray-400">Features</span>
      </a>

      {/* Specs Link */}
      <a
        href="#specs"
        onClick={(e) => {
          e.preventDefault()
          scrollToSection("specs")
        }}
        className="flex flex-col items-center text-gray-400 hover:text-white scale-95 hover:scale-100 active:scale-90 transition-all"
      >
        <span className="material-symbols-outlined text-2xl mb-0.5" style={{ fontVariationSettings: "'FILL' 0" }}>
          info
        </span>
        <span className="text-[10px] font-bold tracking-wide uppercase text-gray-400">Specs</span>
      </a>
    </div>
  )
}
