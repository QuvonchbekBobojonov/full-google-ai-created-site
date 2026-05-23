import React, { useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { Button } from "./ui/button"
import { Eye, X, ArrowRight, CornerDownRight } from "lucide-react"

interface Product {
  id: string
  title: string
  category: string
  image: string
  desc: string
  specs: string[]
}

interface ProductGalleryProps {
  accentColor: "blue" | "gold"
}

export default function ProductGallery({ accentColor }: ProductGalleryProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const accentClass = accentColor === "blue" ? "text-[#0066CC]" : "text-[#D4AF37]"
  const borderAccentClass = accentColor === "blue" ? "focus-within:border-[#0066CC]" : "focus-within:border-[#D4AF37]"
  const bgAccentClass = accentColor === "blue" ? "bg-[#0066CC]" : "bg-[#D4AF37]"

  const products: Product[] = [
    {
      id: "prod-1",
      title: "Model 12 Sculptural Lounge Chair",
      category: "Furniture Design",
      image: "/images/chair.png",
      desc: "A masterpiece of pure structural form. Hand-sculpted matte obsidian composite supports are paired with high-density architectural cushions, creating a perfect tension of comfort and visual art.",
      specs: [
        "Dimensions: 82cm H x 75cm W x 70cm D",
        "Material: Matte Carbon-Fiber & Full-Grain Aniline Leather",
        "Framework: Hand-molded structural carbon composite",
        "Design Origin: Switzerland & Milan Collaborations"
      ]
    },
    {
      id: "prod-2",
      title: "Aether Orbit Spherical Speaker",
      category: "Acoustic Engineering",
      image: "/images/speaker.png",
      desc: "High-fidelity omnidirectional acoustic dispersion encased inside a solid CNC-milled aerospace aluminum shell. The desaturated custom leather padding absorbs excess resonances for pure digital playback.",
      specs: [
        "Acoustics: Beryllium Tweeter & Dual High-Excursion Woofers",
        "Amplifier: Class-D 120W Tri-Amplified Engine",
        "Framework: CNC Aerospace Grade Aluminum Spherical Cabinet",
        "Interfaces: Spatial Audio Broadcast via Ultra Wideband"
      ]
    },
    {
      id: "prod-3",
      title: "Aether Line Desk Lamp",
      category: "Luminaire Design",
      image: "/images/lamp.png",
      desc: "Architectural minimalism defined by pure geometry. Two matte black steel rods support a high-key OLED panel, projecting a clean warm desk wash. Perfectly weighted by a raw solid concrete base.",
      specs: [
        "Light Source: Dual Segment Organic OLED Panel (2700K)",
        "Dimmability: Continuous touch-slide gesture dimmer",
        "Framework: Anodized Steel Bars & Solid Brass Counterweights",
        "Articulation: 360-degree dual-axis high precision pivot"
      ]
    }
  ]

  return (
    <section id="gallery" className="py-32 px-4 md:px-8 max-w-[1200px] mx-auto bg-white rounded-[40px] my-12 shadow-premium-ambient">
      
      {/* Header Block: Gallery Atmosphere */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <span className={`text-label-md font-bold tracking-[0.15em] uppercase mb-4 block ${accentClass}`}>
          Curated Catalog
        </span>
        <h2 className="text-display-lg text-black font-bold tracking-tight mb-6">
          Gallery Collection
        </h2>
        <p className="text-body-lg text-neutral-500 font-normal max-w-xl mx-auto leading-relaxed">
          Each object is treated as museum art. UI elements disappear to celebrate clean silhouettes, authentic tactile materials, and organic squircle geometry.
        </p>
      </div>

      {/* 3-column product list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => setSelectedProduct(product)}
            className="group flex flex-col bg-white border border-neutral-100 rounded-[28px] p-5 shadow-premium-ambient hover:shadow-premium-hover hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] cursor-pointer"
          >
            {/* Image Box */}
            <div className="aspect-[4/3] rounded-[20px] overflow-hidden bg-[#F5F5F7] mb-6 relative">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
              />
              
              {/* Quick eye icon slide in */}
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-premium">
                <div className="glass-panel p-3.5 rounded-full shadow-premium-ambient text-black translate-y-4 group-hover:translate-y-0 transition-premium">
                  <Eye size={18} />
                </div>
              </div>
            </div>

            {/* Content Details */}
            <div className="flex flex-col text-left space-y-2 mt-2">
              <span className={`text-caption font-bold tracking-[0.1em] uppercase ${accentClass}`}>
                {product.category}
              </span>
              <h3 className="text-headline-md text-black font-semibold tracking-tight group-hover:text-black/85 transition-colors">
                {product.title}
              </h3>
              <p className="text-caption text-neutral-400 font-normal line-clamp-2 pt-1 leading-relaxed">
                {product.desc}
              </p>
            </div>
            
            {/* Hover visual cue */}
            <div className="flex items-center gap-1.5 pt-6 mt-auto text-label-md font-semibold text-black/80 group-hover:text-black transition-premium">
              <span>View Specifications</span>
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </div>
          </div>
        ))}
      </div>

      {/* Immersive Glassmorphic Modal Dialog with Backdrop Blur */}
      <Dialog.Root open={!!selectedProduct} onOpenChange={(open) => !open && setSelectedProduct(null)}>
        <Dialog.Portal>
          
          {/* Backdrop blur layer */}
          <Dialog.Overlay className="fixed inset-0 bg-black/20 backdrop-blur-xl z-50 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] animate-fade-in" />
          
          {/* Content Card container */}
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[850px] p-4 md:p-8 z-50 outline-none animate-scale-up">
            <div className="glass-panel shadow-premium-hover rounded-[32px] overflow-hidden flex flex-col md:flex-row relative">
              
              {/* Close Button */}
              <Dialog.Close className="absolute top-6 right-6 p-2 rounded-full hover:bg-neutral-100/40 text-black/80 hover:text-black transition-premium z-10 cursor-pointer">
                <X size={20} />
              </Dialog.Close>

              {selectedProduct && (
                <>
                  {/* Left Side: Product Showcase Image */}
                  <div className="w-full md:w-[45%] aspect-square md:aspect-auto bg-[#F5F5F7] p-6 flex justify-center items-center">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.title}
                      className="w-full h-full object-cover rounded-[20px] shadow-premium-ambient"
                    />
                  </div>

                  {/* Right Side: Product Narrative & Specs */}
                  <div className="w-full md:w-[55%] p-6 md:p-8 flex flex-col justify-center text-left">
                    <span className={`text-caption font-bold tracking-[0.1em] uppercase ${accentClass} mb-2`}>
                      {selectedProduct.category}
                    </span>
                    <Dialog.Title className="text-headline-lg font-bold text-black tracking-tight mb-4">
                      {selectedProduct.title}
                    </Dialog.Title>
                    <Dialog.Description className="text-body-md text-neutral-500 leading-relaxed font-normal mb-6">
                      {selectedProduct.desc}
                    </Dialog.Description>

                    {/* Specifications List */}
                    <div className="space-y-3 pt-6 border-t border-black/5">
                      <h4 className="text-label-md font-bold text-black uppercase tracking-wider mb-3">
                        Technical Specs
                      </h4>
                      {selectedProduct.specs.map((spec, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                          <CornerDownRight size={14} className={`${accentClass} mt-1 flex-shrink-0`} />
                          <span className="text-caption text-neutral-600 font-medium">{spec}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-8 mt-auto">
                      <Button
                        onClick={() => {
                          setSelectedProduct(null)
                          const el = document.getElementById("inquiry")
                          if (el) el.scrollIntoView({ behavior: "smooth" })
                        }}
                        variant="default" 
                        className="w-full shadow-premium-ambient"
                      >
                        Request Industrial Quote
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}
