import React, { useState } from "react"
import { Button } from "./ui/button"
import { Sliders, Sparkles, RefreshCw, Code } from "lucide-react"

interface InteractiveCustomizerProps {
  accentColor: "blue" | "gold"
  setAccentColor: (color: "blue" | "gold") => void
}

export default function InteractiveCustomizer({ accentColor, setAccentColor }: InteractiveCustomizerProps) {
  // Local preview parameters
  const [borderRadius, setBorderRadius] = useState<number>(20) // default 20px
  const [blurAmount, setBlurAmount] = useState<number>(25) // default 25px
  const [shadowSpread, setShadowSpread] = useState<number>(40) // default 40px

  const accentColorValue = accentColor === "blue" ? "#0066CC" : "#D4AF37"
  const accentClass = accentColor === "blue" ? "text-[#0066CC]" : "text-[#D4AF37]"
  const bgAccentClass = accentColor === "blue" ? "bg-[#0066CC]" : "bg-[#D4AF37]"

  // Reset defaults
  const handleReset = () => {
    setAccentColor("blue")
    setBorderRadius(20)
    setBlurAmount(25)
    setShadowSpread(40)
  }

  return (
    <section id="customizer" className="py-32 px-4 md:px-8 max-w-[1200px] mx-auto relative overflow-hidden">
      
      {/* Decorative Blur Background Element */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-neutral-200/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 relative z-10">
        <div className="text-left max-w-2xl space-y-4">
          <span className={`text-label-md font-bold tracking-[0.15em] uppercase block ${accentClass}`}>
            Interactive Design Studio
          </span>
          <h2 className="text-display-lg text-black font-bold tracking-tight">
            Achromatic Customizer
          </h2>
          <p className="text-body-md text-neutral-500 font-normal leading-relaxed">
            Test the tension between monochromatic structure and organic visual tokens. Tweak the corner radii, glass backdrop filter, and accent tiers to inspect the premium emotional response in real time.
          </p>
        </div>
        
        {/* Reset button */}
        <button
          onClick={handleReset}
          className="flex items-center gap-2 self-start md:self-end mt-6 md:mt-0 text-caption font-semibold bg-[#eeeef0] text-black hover:bg-neutral-200 transition-premium px-5 py-2.5 rounded-full cursor-pointer"
        >
          <RefreshCw size={12} />
          <span>Restore Studio Presets</span>
        </button>
      </div>

      {/* Customizer Playground Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch relative z-10">
        
        {/* Left Side: Controls Panel (5 columns) */}
        <div className="lg:col-span-5 bg-white border border-neutral-100 rounded-[28px] p-6 md:p-8 shadow-premium-ambient flex flex-col justify-between space-y-8">
          
          <div className="space-y-8">
            <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-100">
              <Sliders size={18} className={accentClass} />
              <h3 className="text-headline-md font-bold text-black tracking-tight">Control Panel</h3>
            </div>

            {/* Accent Color Toggle */}
            <div className="flex flex-col text-left space-y-3">
              <label className="text-label-md font-bold text-neutral-800 uppercase tracking-wider">
                Accent Token
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setAccentColor("blue")}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-caption font-bold border transition-premium cursor-pointer ${
                    accentColor === "blue"
                      ? "border-[#0066CC] bg-[#0066CC]/5 text-[#0066CC] ring-2 ring-[#0066CC]/15"
                      : "border-neutral-200 bg-transparent text-neutral-500 hover:text-neutral-800 hover:border-neutral-300"
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0066CC]" />
                  <span>Vibrant Blue (#0066CC)</span>
                </button>

                <button
                  onClick={() => setAccentColor("gold")}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-caption font-bold border transition-premium cursor-pointer ${
                    accentColor === "gold"
                      ? "border-[#D4AF37] bg-[#D4AF37]/5 text-[#D4AF37] ring-2 ring-[#D4AF37]/15"
                      : "border-neutral-200 bg-transparent text-neutral-500 hover:text-neutral-800 hover:border-neutral-300"
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                  <span>Muted Gold (#D4AF37)</span>
                </button>
              </div>
            </div>

            {/* Border Radius Range Slider */}
            <div className="flex flex-col text-left space-y-3">
              <div className="flex justify-between items-center text-label-md font-bold text-neutral-800 uppercase tracking-wider">
                <span>Corner Radius</span>
                <span className="text-neutral-400 font-medium normal-case">{borderRadius}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="32"
                value={borderRadius}
                onChange={(e) => setBorderRadius(Number(e.target.value))}
                className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[10px] text-neutral-400 font-semibold tracking-wide">
                <span>0PX (SHARP)</span>
                <span>20PX (ORGANIC)</span>
                <span>32PX (FLUID)</span>
              </div>
            </div>

            {/* Glass Backdrop Blur Slider */}
            <div className="flex flex-col text-left space-y-3">
              <div className="flex justify-between items-center text-label-md font-bold text-neutral-800 uppercase tracking-wider">
                <span>Glass backdrop-blur</span>
                <span className="text-neutral-400 font-medium normal-case">{blurAmount}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={blurAmount}
                onChange={(e) => setBlurAmount(Number(e.target.value))}
                className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[10px] text-neutral-400 font-semibold tracking-wide">
                <span>0PX (RAW)</span>
                <span>25PX (DEFAULT BLUR)</span>
                <span>40PX (DEEP FOCUS)</span>
              </div>
            </div>

            {/* Shadow Spread Slider */}
            <div className="flex flex-col text-left space-y-3">
              <div className="flex justify-between items-center text-label-md font-bold text-neutral-800 uppercase tracking-wider">
                <span>Ambient Shadow spread</span>
                <span className="text-neutral-400 font-medium normal-case">{shadowSpread}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="80"
                value={shadowSpread}
                onChange={(e) => setShadowSpread(Number(e.target.value))}
                className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-black"
              />
              <div className="flex justify-between text-[10px] text-neutral-400 font-semibold tracking-wide">
                <span>0PX (FLAT)</span>
                <span>40px (DIFFUSED)</span>
                <span>80px (MAX ELEVATION)</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-neutral-100 text-caption text-neutral-400 flex items-start gap-2 text-left">
            <Sparkles size={14} className={`${accentClass} flex-shrink-0 mt-0.5`} />
            <p>
              Applying organic border radii creates an organic, squircle-like envelope for high-fidelity photography, keeping items premium and accessible.
            </p>
          </div>
        </div>

        {/* Right Side: Interactive Preview Canvas (7 columns) */}
        <div className="lg:col-span-7 bg-[#F5F5F7] border border-neutral-200/50 rounded-[28px] p-6 md:p-8 flex flex-col justify-between items-center relative min-h-[500px]">
          
          {/* Subtle Grid Canvas Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#e5e5e7_1px,transparent_1px)] [background-size:24px_24px] opacity-40 rounded-[28px] pointer-events-none" />

          <span className="text-caption font-bold text-neutral-400 uppercase tracking-wider mb-6 relative z-10 self-start">
            Live Preview Space
          </span>

          {/* Dynamic Mockup Card - Reacting to controls */}
          <div
            style={{
              borderRadius: `${borderRadius}px`,
              boxShadow: `0 ${shadowSpread / 2}px ${shadowSpread}px rgba(0, 0, 0, 0.05)`,
              backdropFilter: `blur(${blurAmount}px)`,
              WebkitBackdropFilter: `blur(${blurAmount}px)`,
              backgroundColor: `rgba(255, 255, 255, 0.65)`,
              border: `1px solid rgba(255, 255, 255, 0.45)`,
            }}
            className="w-full max-w-[380px] p-6 space-y-5 text-left relative z-10 transition-all duration-300"
          >
            {/* Header / Badge */}
            <div className="flex justify-between items-center">
              <span
                style={{ borderRadius: `${borderRadius / 2}px` }}
                className="bg-black/5 text-[10px] font-bold text-neutral-800 px-3 py-1 tracking-wider uppercase"
              >
                Mock Object
              </span>
              <span className={`text-[11px] font-bold tracking-wide flex items-center gap-1 ${accentClass}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${bgAccentClass}`} />
                Active
              </span>
            </div>

            {/* Product details */}
            <div className="space-y-1">
              <h4 className="text-headline-md font-bold text-black tracking-tight">Minimal Chrono</h4>
              <p className="text-caption text-neutral-500 font-medium">Achromatic Series II</p>
            </div>

            {/* Input field mockup inside card */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                Configuration Label
              </label>
              <input
                type="text"
                placeholder="Interactive Form Input..."
                style={{ borderRadius: `${borderRadius}px` }}
                className={`w-full px-4 py-2.5 text-caption bg-[#F5F5F7] border border-transparent text-neutral-800 placeholder-neutral-400 transition-premium focus:outline-none focus:bg-white border-neutral-200/40 focus:border-[#0066CC]`}
              />
            </div>

            {/* Button mockup inside card */}
            <button
              style={{
                borderRadius: `${borderRadius}px`,
                backgroundColor: "#000000",
                color: "#ffffff"
              }}
              className="w-full py-3 text-label-md font-bold hover:bg-neutral-800 transition-premium shadow-premium-ambient cursor-pointer select-none active:scale-[0.98]"
            >
              Order Specification
            </button>
          </div>

          {/* Dynamic Generated CSS snippet */}
          <div className="w-full mt-8 relative z-10">
            <div className="bg-black/90 rounded-[18px] p-4 text-left font-mono text-[12px] text-neutral-300 shadow-premium-ambient border border-white/5">
              <div className="flex justify-between items-center pb-2 mb-2.5 border-b border-white/10">
                <div className="flex items-center gap-1.5 text-neutral-400">
                  <Code size={13} className={accentClass} />
                  <span className="font-bold text-[10px] uppercase tracking-wider">Generated Design Tokens</span>
                </div>
                <span className="text-[10px] text-neutral-500 uppercase font-semibold">CSS Properties</span>
              </div>
              <div className="space-y-1">
                <div>
                  <span className="text-neutral-500">.premium-object </span>{"{"}
                </div>
                <div className="pl-4">
                  <span className="text-[#e2e2e4]">border-radius:</span>{" "}
                  <span className={accentClass}>{borderRadius}px</span>;
                </div>
                <div className="pl-4">
                  <span className="text-[#e2e2e4]">backdrop-filter:</span>{" "}
                  <span className="text-neutral-400">blur(</span>
                  <span className={accentClass}>{blurAmount}px</span>
                  <span className="text-neutral-400">)</span>;
                </div>
                <div className="pl-4">
                  <span className="text-[#e2e2e4]">box-shadow:</span>{" "}
                  <span className="text-neutral-400">0 {shadowSpread / 2}px {shadowSpread}px rgba(0, 0, 0, 0.05)</span>;
                </div>
                <div className="pl-4">
                  <span className="text-[#e2e2e4]">accent-color:</span>{" "}
                  <span className={accentClass}>{accentColorValue}</span>;
                </div>
                <div>{"}"}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
