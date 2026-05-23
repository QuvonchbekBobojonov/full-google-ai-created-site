import React from "react"

interface HeroProps {
  scrollToSection: (id: string) => void
  onBuyClick: () => void
}

export default function Hero({ scrollToSection, onBuyClick }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-black pt-24 pb-16 px-6">
      
      {/* Immersive Background Image (visible on desktop only as a floating backdrop) */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none hidden md:block">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnUhIfey5Bdfvu7GwzrEjfOLZ_-bBll6d4I26t3dp9LvYzSsqD2WStSgTM23KKsPBt1fkfcgBTzX-XPyqSiDjqPnI29QnBwhr28Z-w8vk6vUvStZ25pQMc_F0gs0na2OeGDCI4X_ZXluYCwGt-Lj3m-9sct0cqTJnEpVHKQBVzmUYt3Ijr6jFcIVTuW-SSDuDzwaMJNticGQNoYVhdzqkwTLUTk_LdzOOnnBFiCDyq6w6dMs9j8iSV--_freNdou90nOMAVffvRe4"
          alt="iPhone 15 Pro Titanium Frame"
          className="w-full h-full object-cover opacity-80 animate-float"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
      </div>

      {/* Copy Content & Visual mockup wrapper */}
      <div className="relative z-10 text-center max-w-4xl w-full flex flex-col items-center">
        
        {/* Entrance animations */}
        <div className="reveal active mb-8 flex flex-col items-center">
          {/* Dynamic Typographical header */}
          <h1 className="text-display-lg-mobile md:text-display-lg font-bold mb-6 tracking-tight text-white drop-shadow-2xl">
            iPhone 15 Pro. <br />
            <span className="text-shimmer bg-gradient-to-r from-neutral-400 via-white to-neutral-400 bg-[length:200%_auto] animate-shimmer">
              Titan qudrati.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-body-lg text-gray-300 max-w-2xl mx-auto mb-10 font-normal leading-relaxed">
            Eng kuchli chip. Eng ilg'or kamera. Eng chidamli korpus.
          </p>

          {/* CTA Buttons row */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md sm:max-w-none">
            <button
              onClick={onBuyClick}
              className="w-full sm:w-auto bg-white text-black font-label-md text-label-md px-10 py-4 rounded-full hover:bg-gray-200 transition-all duration-300 btn-glow font-bold cursor-pointer"
            >
              Sotib olish
            </button>
            
            <button
              onClick={() => scrollToSection("features")}
              className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white font-label-md text-label-md px-10 py-4 rounded-full hover:bg-white/20 transition-all duration-300 font-bold cursor-pointer"
            >
              Batafsil
            </button>
          </div>
        </div>

        {/* High-Fidelity Device Mockup Image (Visible only on mobile viewports) */}
        <div className="w-full max-w-4xl mx-auto mt-8 reveal active transition-all duration-500 delay-200 md:hidden">
          <img
            src="https://lh3.googleusercontent.com/aida/ADBb0ujQwoTatn24Bqc0G4R0n6ElNhQ6szZJ2bw9lzPMbVciFUhpw4OCXla_IRbAyfcMQ61UhO47Rz3jb_QS0rxRmQ0XG_-uNoiV8NIOs0q2fRExSdEMMF-j2p2kqh8y-JBsh6ZqFLDQDAdP7hfCFOQsKO0guKoW2-debzSsz0xQlr7L_SgeJtWhGguP37JGd_z7VW3-RmVpCDJp-eOEa_vYuD_El7Fyfz3leSphA-DBt-mjzFDzYmnVegzpe70"
            alt="iPhone 15 Pro high-fidelity device display"
            className="w-full h-auto object-cover rounded-[28px] shadow-2xl border border-white/10"
          />
        </div>

      </div>
    </section>
  )
}
