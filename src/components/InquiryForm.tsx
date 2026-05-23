import React, { useState } from "react"
import { Button } from "./ui/button"
import { Send, CheckCircle, Sliders } from "lucide-react"

interface InquiryFormProps {
  accentColor: "blue" | "gold"
}

export default function InquiryForm({ accentColor }: InquiryFormProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    org: "",
    message: ""
  })
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false)

  const accentClass = accentColor === "blue" ? "text-[#0066CC]" : "text-[#D4AF37]"
  const bgAccentClass = accentColor === "blue" ? "bg-[#0066CC]" : "bg-[#D4AF37]"
  const borderFocusClass = accentColor === "blue" ? "focus:border-[#0066CC] focus:ring-[#0066CC]/15" : "focus:border-[#D4AF37] focus:ring-[#D4AF37]/15"

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formState.name || !formState.email) return
    setIsSubmitted(true)
  }

  const handleReset = () => {
    setFormState({ name: "", email: "", org: "", message: "" })
    setIsSubmitted(false)
  }

  return (
    <section id="inquiry" className="py-32 px-4 md:px-8 max-w-[1200px] mx-auto bg-white rounded-[40px] shadow-premium-ambient mb-24 relative overflow-hidden">
      
      {/* Decorative Blur Background Element */}
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-neutral-100 rounded-full blur-[80px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Info Box: occupying center / side columns */}
        <div className="lg:col-span-5 text-left space-y-6 lg:pr-6">
          <span className={`text-label-md font-bold tracking-[0.15em] uppercase block ${accentClass}`}>
            Secure Collaboration
          </span>
          <h2 className="text-display-lg text-black font-bold tracking-tight">
            Request Consultation
          </h2>
          <p className="text-body-lg text-neutral-500 font-normal leading-relaxed">
            Collaborate with our Swiss industrial design lab on custom monochrome integrations, exclusive hardware prototypes, or spatial design consulting.
          </p>

          <div className="space-y-4 pt-6">
            <div className="flex items-center gap-4 text-body-md text-neutral-700 font-medium">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center bg-neutral-100 ${accentClass}`}>01</span>
              <span>Exclusive Architectural Projects</span>
            </div>
            <div className="flex items-center gap-4 text-body-md text-neutral-700 font-medium">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center bg-neutral-100 ${accentClass}`}>02</span>
              <span>Premium Hardware Customization</span>
            </div>
            <div className="flex items-center gap-4 text-body-md text-neutral-700 font-medium">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center bg-neutral-100 ${accentClass}`}>03</span>
              <span>Strict Editorial Materials Only</span>
            </div>
          </div>
        </div>

        {/* Right Form: minimalist light gray inputs */}
        <div className="lg:col-span-7 bg-[#F5F5F7]/70 border border-neutral-200/40 rounded-[28px] p-6 md:p-10 shadow-premium-ambient backdrop-blur-md relative min-h-[460px] flex flex-col justify-center">
          
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-label-md font-bold text-neutral-800 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="Enter your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className={`w-full px-5 py-4 bg-[#F5F5F7] border border-transparent rounded-[20px] text-body-md text-neutral-800 placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-4 transition-premium ${borderFocusClass}`}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-label-md font-bold text-neutral-800 uppercase tracking-wider">
                    Business Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="name@organization.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className={`w-full px-5 py-4 bg-[#F5F5F7] border border-transparent rounded-[20px] text-body-md text-neutral-800 placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-4 transition-premium ${borderFocusClass}`}
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="space-y-2">
                <label htmlFor="org" className="text-label-md font-bold text-neutral-800 uppercase tracking-wider">
                  Organization / Brand
                </label>
                <input
                  type="text"
                  id="org"
                  placeholder="e.g. Aether Architecture Studio"
                  value={formState.org}
                  onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                  className={`w-full px-5 py-4 bg-[#F5F5F7] border border-transparent rounded-[20px] text-body-md text-neutral-800 placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-4 transition-premium ${borderFocusClass}`}
                />
              </div>

              {/* Row 3 */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-label-md font-bold text-neutral-800 uppercase tracking-wider">
                  Design Brief / Inquiry
                  <span className="text-neutral-400 normal-case font-medium ml-1.5">(Optional)</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Describe your premium project or custom specification brief..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className={`w-full px-5 py-4 bg-[#F5F5F7] border border-transparent rounded-[20px] text-body-md text-neutral-800 placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-4 transition-premium resize-none ${borderFocusClass}`}
                />
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  variant="default"
                  className="w-full flex items-center justify-center gap-2 shadow-premium-ambient"
                >
                  <Send size={15} />
                  <span>Submit Secure Brief</span>
                </Button>
              </div>
            </form>
          ) : (
            // Glass success modal card
            <div className="text-center space-y-6 py-8 animate-scale-up">
              <div className="flex justify-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white bg-black shadow-premium-ambient`}>
                  <CheckCircle size={32} className={accentClass} />
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-headline-lg font-bold text-black tracking-tight">Brief Transmitted</h3>
                <p className="text-body-md text-neutral-500 font-normal max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-black">{formState.name}</span>. Your design inquiry has been logged securely under the token. An industrial coordinator will reach out within 24 hours.
                </p>
              </div>

              <div className="pt-6 max-w-xs mx-auto">
                <Button
                  onClick={handleReset}
                  variant="secondary"
                  className="w-full"
                >
                  Submit Another Brief
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
