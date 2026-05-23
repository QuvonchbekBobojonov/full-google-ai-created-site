import React from "react"

export default function Specs() {
  const specsList = [
    {
      icon: "smartphone",
      title: "Displey",
      desc: '6.1" va 6.7" Super Retina XDR displey. ProMotion texnologiyasi va Always-On xususiyati.'
    },
    {
      icon: "notifications_active",
      title: "Dynamic Island",
      desc: "Bildirishnomalar va jonli harakatlar bilan ishlashning yangicha va o'ta interaktiv usuli."
    },
    {
      icon: "usb",
      title: "USB-C",
      desc: "Yangi universal USB-C ulagichi orqali 20x gacha tezroq ma'lumot uzatish imkoniyati (USB 3)."
    }
  ]

  return (
    <section id="specs" className="py-32 bg-[#111] border-y border-white/5 relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16">
        
        {/* Section Header */}
        <h2 className="text-display-lg-mobile md:text-display-lg font-bold text-center text-white mb-20 reveal active tracking-tight">
          Texnik tavsiflar
        </h2>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal active">
          {specsList.map((spec, i) => (
            <div
              key={i}
              className="bg-black/50 border border-white/10 rounded-[24px] p-8 hover:bg-black/80 hover:border-white/20 transition-all duration-500 shadow-premium-ambient text-left flex flex-col group hover:-translate-y-1"
            >
              {/* Material Icon Wrapper */}
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined text-white text-3xl">
                  {spec.icon}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-headline-md font-semibold text-white mb-3 tracking-tight">
                {spec.title}
              </h3>

              {/* Description */}
              <p className="text-body-md text-gray-400 font-normal leading-relaxed">
                {spec.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
