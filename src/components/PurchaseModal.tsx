import React, { useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { X, Send, CheckCircle, Calculator, ChevronRight } from "lucide-react"

interface PurchaseModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function PurchaseModal({ isOpen, onClose }: PurchaseModalProps) {
  // Configurator states
  const [model, setModel] = useState<"pro" | "promax">("pro")
  const [selectedColor, setSelectedColor] = useState<number>(0)
  const [storage, setStorage] = useState<number>(256) // default 256GB
  
  // Checkout form states
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [region, setRegion] = useState("Toshkent")
  const [isOrdered, setIsOrdered] = useState(false)

  const colors = ["Tabiiy Titan", "Ko'k Titan", "Oq Titan", "Qora Titan"]
  const storageOptions = model === "pro" ? [128, 256, 512, 1024] : [256, 512, 1024]

  // Dynamic price calculation
  const getPrice = () => {
    let base = model === "pro" ? 999 : 1199
    
    // Storage additions
    if (storage === 256) {
      if (model === "pro") base += 100 // 128 is base for Pro, 256 is +100
    } else if (storage === 512) {
      base += model === "pro" ? 300 : 200 // 256 is base for Pro Max, 512 is +200
    } else if (storage === 1024) {
      base += model === "pro" ? 500 : 400 // 1TB
    }
    return base
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !phone) return
    setIsOrdered(true)
  }

  const handleReset = () => {
    setName("")
    setPhone("")
    setRegion("Toshkent")
    setIsOrdered(false)
    onClose()
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        {/* Dark blurred backdrop */}
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-xl z-50 transition-all duration-300" />
        
        {/* Content panel */}
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[900px] p-4 md:p-6 z-50 outline-none">
          <div className="bg-neutral-950 border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col lg:flex-row relative max-h-[90vh] overflow-y-auto lg:overflow-visible">
            
            {/* Close Button */}
            <Dialog.Close className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer z-10">
              <X size={20} />
            </Dialog.Close>

            {!isOrdered ? (
              <>
                {/* Left Side: Configurator (60%) */}
                <div className="w-full lg:w-[58%] p-6 md:p-8 space-y-6 text-left border-b lg:border-b-0 lg:border-r border-white/10">
                  <div className="flex items-center gap-2">
                    <Calculator size={18} className="text-white/60" />
                    <span className="text-caption font-bold text-neutral-400 uppercase tracking-wider">
                      Studio Configurator
                    </span>
                  </div>

                  <Dialog.Title className="text-headline-lg font-bold text-white tracking-tight">
                    iPhone 15 Pro
                  </Dialog.Title>

                  {/* 1. Choose Model */}
                  <div className="space-y-3">
                    <label className="text-label-md font-bold text-neutral-300 uppercase tracking-wider block">
                      1. Modelni tanlang
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => {
                          setModel("pro")
                          setStorage(128)
                        }}
                        className={`p-4 rounded-[20px] border flex flex-col gap-1 text-left cursor-pointer transition-all ${
                          model === "pro"
                            ? "border-white bg-white/5"
                            : "border-white/10 hover:bg-white/5"
                        }`}
                      >
                        <span className="text-caption font-bold text-white">iPhone 15 Pro</span>
                        <span className="text-[11px] text-neutral-400">6.1-dyuymli displey</span>
                      </button>
                      <button
                        onClick={() => {
                          setModel("promax")
                          setStorage(256)
                        }}
                        className={`p-4 rounded-[20px] border flex flex-col gap-1 text-left cursor-pointer transition-all ${
                          model === "promax"
                            ? "border-white bg-white/5"
                            : "border-white/10 hover:bg-white/5"
                        }`}
                      >
                        <span className="text-caption font-bold text-white">iPhone 15 Pro Max</span>
                        <span className="text-[11px] text-neutral-400">6.7-dyuymli displey</span>
                      </button>
                    </div>
                  </div>

                  {/* 2. Choose Color */}
                  <div className="space-y-3">
                    <label className="text-label-md font-bold text-neutral-300 uppercase tracking-wider block">
                      2. Rangi: <span className="text-white font-bold">{colors[selectedColor]}</span>
                    </label>
                    <div className="flex gap-4">
                      {colors.map((c, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedColor(i)}
                          className={`w-10 h-10 rounded-full border-2 transition-all cursor-pointer flex items-center justify-center ${
                            selectedColor === i ? "border-white" : "border-transparent"
                          }`}
                          title={c}
                        >
                          <div
                            style={{
                              backgroundColor:
                                i === 0
                                  ? "#8b8b8b"
                                  : i === 1
                                  ? "#464c55"
                                  : i === 2
                                  ? "#f3f2ec"
                                  : "#3d3d3d",
                            }}
                            className="w-7 h-7 rounded-full border border-white/20"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Choose Storage */}
                  <div className="space-y-3">
                    <label className="text-label-md font-bold text-neutral-300 uppercase tracking-wider block">
                      3. Xotira hajmi
                    </label>
                    <div className="grid grid-cols-4 gap-3">
                      {storageOptions.map((st) => (
                        <button
                          key={st}
                          onClick={() => setStorage(st)}
                          className={`py-3.5 rounded-[16px] border text-caption font-bold tracking-wide cursor-pointer transition-all ${
                            storage === st
                              ? "border-white bg-white/10 text-white"
                              : "border-white/10 text-neutral-400 hover:text-white"
                          }`}
                        >
                          {st === 1024 ? "1 TB" : `${st} GB`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side: Order Details & Form (40%) */}
                <div className="w-full lg:w-[42%] p-6 md:p-8 bg-neutral-900/40 flex flex-col justify-between text-left">
                  <div className="space-y-6">
                    <div className="pb-4 border-b border-white/10">
                      <span className="text-caption text-neutral-400 font-bold uppercase tracking-wider block">
                        Buyurtma Xulosasi
                      </span>
                      <div className="flex justify-between items-end mt-4">
                        <div className="space-y-1">
                          <h4 className="text-body-md font-bold text-white">
                            iPhone 15 Pro {model === "promax" ? "Max" : ""}
                          </h4>
                          <p className="text-[11px] text-neutral-400 font-semibold uppercase">
                            {colors[selectedColor]} • {storage === 1024 ? "1TB" : `${storage}GB`}
                          </p>
                        </div>
                        <div className="text-headline-md font-bold text-white">
                          ${getPrice()}
                        </div>
                      </div>
                    </div>

                    {/* Preorder details */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="space-y-2">
                        <label htmlFor="modal-name" className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                          Ism va Familiya
                        </label>
                        <input
                          type="text"
                          id="modal-name"
                          required
                          placeholder="Ismingizni kiriting"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-950 border border-white/10 rounded-[16px] text-caption text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-all"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="modal-phone" className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                          Telefon raqam
                        </label>
                        <input
                          type="tel"
                          id="modal-phone"
                          required
                          placeholder="+998 (90) 123-45-67"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-950 border border-white/10 rounded-[16px] text-caption text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-all"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="modal-region" className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                          Yetkazib berish hududi
                        </label>
                        <select
                          id="modal-region"
                          value={region}
                          onChange={(e) => setRegion(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-950 border border-white/10 rounded-[16px] text-caption text-white focus:outline-none focus:border-white transition-all cursor-pointer"
                        >
                          <option value="Toshkent">Toshkent shahri</option>
                          <option value="Samarqand">Samarqand viloyati</option>
                          <option value="Buxoro">Buxoro viloyati</option>
                          <option value="Vodiy">Farg'ona vodiysi</option>
                          <option value="Xorazm">Xorazm viloyati</option>
                        </select>
                      </div>

                      <div className="pt-4">
                        <button
                          type="submit"
                          className="w-full py-4 bg-white text-black font-label-md text-label-md px-6 rounded-full hover:bg-gray-200 transition-all duration-300 font-bold btn-glow flex items-center justify-center gap-2 cursor-pointer shadow-premium-ambient"
                        >
                          <Send size={14} />
                          <span>Buyurtma Berish</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </>
            ) : (
              // Order Success block
              <div className="w-full p-12 text-center space-y-6 flex flex-col justify-center items-center min-h-[350px] animate-scale-up bg-neutral-950">
                <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-lg animate-pulse">
                  <CheckCircle size={36} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-headline-lg font-bold text-white tracking-tight">Buyurtma Qabul Qilindi</h3>
                  <p className="text-body-md text-neutral-400 max-w-md mx-auto leading-relaxed">
                    Rahmat, <span className="font-semibold text-white">{name}</span>! Sizning{" "}
                    <span className="font-semibold text-white">
                      iPhone 15 Pro {model === "promax" ? "Max" : ""} ({storage === 1024 ? "1TB" : `${storage}GB`}, {colors[selectedColor]})
                    </span>{" "}
                    uchun buyurtmangiz qabul qilindi. Operatorimiz tez orada siz bilan bog'lanadi.
                  </p>
                </div>
                <div className="pt-4 max-w-xs w-full">
                  <button
                    onClick={handleReset}
                    className="w-full py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-caption font-bold text-white transition-all cursor-pointer"
                  >
                    Yopish
                  </button>
                </div>
              </div>
            )}

          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
