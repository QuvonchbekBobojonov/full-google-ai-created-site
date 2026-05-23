import React, { useState, useEffect } from "react"
import { Eye, ChevronRight } from "lucide-react"

interface FeaturesProps {
  accentColor: "blue" | "gold"
}

export default function Features({ accentColor }: FeaturesProps) {
  // Titanium Variant Selector States
  const [selectedTitan, setSelectedTitan] = useState<number>(0)
  
  // A17 Benchmark state to trigger animations
  const [animateBars, setAnimateBars] = useState(false)

  const titanVariants = [
    { name: "Tabiiy Titan", colorCode: "#8b8b8b", desc: "Aerokosmik sinfdagi tabiiy titan metall jilosi." },
    { name: "Ko'k Titan", colorCode: "#464c55", desc: "Chuqur, desaturatsiya qilingan ko'k titan jozibasi." },
    { name: "Oq Titan", colorCode: "#f3f2ec", desc: "Yorqin va mukammal oq titan tozaligi." },
    { name: "Qora Titan", colorCode: "#3d3d3d", desc: "Mat to'q qora titanium klassik salobati." }
  ]

  // Detect when benchmark section enters view to animate bars
  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById("chip-benchmarks")
      if (el) {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.85) {
          setAnimateBars(true)
        }
      }
    }
    window.addEventListener("scroll", handleScroll)
    // Run once initially
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="features" className="py-32 bg-black relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 space-y-32">
        
        {/* Feature 1: Camera Grid (48MP) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center reveal active">
          {/* Left Visual Card */}
          <div className="order-2 lg:order-1 rounded-[28px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-4 relative group shadow-premium-ambient hover:border-white/20 transition-premium">
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent z-10" />
            <img
              src="https://lh3.googleusercontent.com/aida/ADBb0ujEfGquxg6wQTJXpwhr3LD_A_bbLCu5Z926vyr3mgyi0nsLmksL-40lZimXtY4x_3gU0kwRyt0qNY4WSxeKCbo03pxoW7JSNR6WcBdbefNYrmNXRTR61J-_HnZRBrvW8yAhOgYbukKVVylYjDlcjnA4KmqCVI1PaOjhmhrBbmqWxk-gHI6Wstt6vLKAFHsolsFX5zIp3q-ndn7Isyap9I15IluPC8PJXGP22RfqgsUYCGGMkiZo6JjO8YQ"
              alt="iPhone 15 Pro Camera System"
              className="w-full h-auto object-cover rounded-[20px] transition-transform duration-700 group-hover:scale-105"
            />
            {/* 48MP badge indicator */}
            <div className="absolute bottom-8 left-8 z-20">
              <span className="bg-black/60 backdrop-blur-md border border-white/20 text-white font-caption text-caption px-4 py-1.5 rounded-full mb-2 inline-block font-semibold">
                48MP Sensor
              </span>
            </div>
          </div>

          {/* Right Copy */}
          <div className="order-1 lg:order-2 space-y-6 lg:pl-12 text-left">
            <span className="text-label-md font-bold tracking-[0.1em] text-neutral-400 uppercase">
              Foto va Video San'ati
            </span>
            <h2 className="text-headline-lg font-bold text-white tracking-tight">
              Pro darajadagi kamera
            </h2>
            <p className="text-body-md text-gray-400 font-normal leading-relaxed">
              Mutlaqo yangi 48MP asosiy kamera. Har bir detalni, hatto eng qorong'i sharoitlarda ham hayratnarli aniqlik, rang chuqurligi va premium tasvir sifati bilan muhrlang.
            </p>
            
            {/* Custom bullet points with Material symbols */}
            <ul className="space-y-4 pt-4 border-t border-white/5">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-white text-xl">lens</span>
                <span className="text-body-md text-gray-300 font-medium">Kengaytirilgan 5x optik yaqinlashtirish (zum)</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-white text-xl">nightlight</span>
                <span className="text-body-md text-gray-300 font-medium">Mukammal va toza tungi portretlar rejimi</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Feature 2: A17 Pro Chip & Live Benchmarks */}
        <div id="chip-benchmarks" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center reveal active">
          {/* Left Copy & Benchmark bars */}
          <div className="space-y-6 lg:pr-12 text-left">
            <span className="text-label-md font-bold tracking-[0.1em] text-neutral-400 uppercase">
              Inqilobiy Unumdorlik
            </span>
            <h2 className="text-headline-lg font-bold text-white tracking-tight">
              A17 Pro chipi
            </h2>
            <p className="text-body-md text-gray-400 font-normal leading-relaxed">
              Sanoatdagi birinchi 3 nanometrli mobil chip. Mobil o'yinlar uchun mislsiz samaradorlik, tezkor neyron dvigateli va apparat darajasidagi ray tracing imkoniyatlari.
            </p>

            {/* Interactive Benchmark progress bars */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[24px] p-6 mt-8 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-label-md text-gray-300 font-semibold">GPU unumdorligi (6-yadro)</span>
                  <span className="text-label-md text-white font-bold tracking-wider">+20%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div
                    className="bg-white h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: animateBars ? "80%" : "0%" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-label-md text-gray-300 font-semibold">CPU tezligi (2-kichik yadro)</span>
                  <span className="text-label-md text-white font-bold tracking-wider">+10%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div
                    className="bg-white h-2 rounded-full transition-all duration-1000 ease-out delay-200"
                    style={{ width: animateBars ? "90%" : "0%" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual: Hardware Chip representation */}
          <div className="rounded-[28px] overflow-hidden border border-white/10 bg-neutral-900/50 p-12 flex items-center justify-center relative min-h-[400px] shadow-premium-ambient hover:border-white/20 transition-premium">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />
            
            {/* Modern microchip core illustration */}
            <div className="relative w-52 h-52 border border-white/20 rounded-[32px] bg-black shadow-[0_0_60px_rgba(255,255,255,0.1)] flex flex-col items-center justify-center hover:scale-105 transition-transform duration-500 cursor-pointer group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent rounded-[32px]" />
              
              <span className="text-display-lg font-bold text-white/50 tracking-tighter group-hover:text-white transition-colors duration-500">
                A17
              </span>
              <span className="text-caption font-bold text-white/40 tracking-[0.2em] uppercase mt-1 group-hover:text-white/80 transition-colors duration-500">
                PRO
              </span>
              
              {/* Microchip terminals */}
              <div className="absolute -top-4 w-px h-8 bg-gradient-to-b from-transparent to-white/30 left-1/4" />
              <div className="absolute -top-4 w-px h-8 bg-gradient-to-b from-transparent to-white/30 left-3/4" />
              <div className="absolute -bottom-4 w-px h-8 bg-gradient-to-t from-transparent to-white/30 left-1/4" />
              <div className="absolute -bottom-4 w-px h-8 bg-gradient-to-t from-transparent to-white/30 left-3/4" />
              <div className="absolute -left-4 h-px w-8 bg-gradient-to-r from-transparent to-white/30 top-1/4" />
              <div className="absolute -left-4 h-px w-8 bg-gradient-to-r from-transparent to-white/30 top-3/4" />
              <div className="absolute -right-4 h-px w-8 bg-gradient-to-l from-transparent to-white/30 top-1/4" />
              <div className="absolute -right-4 h-px w-8 bg-gradient-to-l from-transparent to-white/30 top-3/4" />
            </div>
          </div>
        </div>

        {/* Feature 3: Aerokosmik Titan (Color selector carousel) */}
        <div className="text-center max-w-4xl mx-auto space-y-8 reveal active pt-16">
          <div className="space-y-4">
            <span className="text-label-md font-bold tracking-[0.15em] text-neutral-400 uppercase">
              Mukammal Qotishma
            </span>
            <h2 className="text-headline-lg font-bold text-white text-shimmer bg-gradient-to-r from-gray-400 via-white to-gray-400 bg-[length:200%_auto] animate-shimmer inline-block">
              Aerokosmik Titan
            </h2>
            <p className="text-body-md text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Marsga uchadigan kosmik kemalarda ishlatiladigan xuddi shu 5-darajali titan qotishmasi. Yengillik va chidamlilikning mukammal uyg'unligi. Aether tarixidagi eng yengil Pro modeli.
            </p>
          </div>

          {/* Color Selection Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto pt-8">
            {titanVariants.map((variant, index) => (
              <button
                key={index}
                onClick={() => setSelectedTitan(index)}
                className={`bg-white/5 border rounded-[20px] p-5 flex flex-col items-center justify-center gap-3.5 transition-all duration-300 cursor-pointer select-none hover:bg-white/10 active:scale-[0.98] ${
                  selectedTitan === index
                    ? "border-white ring-2 ring-white/10 bg-white/10"
                    : "border-white/10"
                }`}
              >
                <div
                  style={{ backgroundColor: variant.colorCode }}
                  className="w-9 h-9 rounded-full border border-white/20 shadow-premium-ambient"
                />
                <span className="text-caption font-bold text-gray-300 tracking-wide">
                  {variant.name}
                </span>
              </button>
            ))}
          </div>

          {/* Dynamic Variant Description Block with transition */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 max-w-lg mx-auto rounded-[24px] p-5 text-center shadow-premium-ambient mt-8 min-h-[70px] flex items-center justify-center transition-all duration-500">
            <div className="space-y-1">
              <span className="text-label-md font-bold text-white uppercase tracking-wider block">
                {titanVariants[selectedTitan].name}
              </span>
              <p className="text-caption text-neutral-400 font-medium">
                {titanVariants[selectedTitan].desc}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
