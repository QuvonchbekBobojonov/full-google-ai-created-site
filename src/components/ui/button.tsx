import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: "default" | "secondary" | "link" | "outline"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center text-label-md transition-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066CC] disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] select-none cursor-pointer",
          // Brand buttons feature a 20px+ corner radius
          "rounded-[20px] px-8 py-3.5 font-semibold",
          variant === "default" && "bg-black text-white hover:bg-neutral-800 shadow-premium-ambient active:bg-black",
          variant === "secondary" && "bg-[#F5F5F7] text-neutral-800 hover:bg-[#E5E5E7]",
          variant === "outline" && "border border-neutral-300 bg-transparent text-neutral-800 hover:bg-neutral-50",
          variant === "link" && "bg-transparent text-[#0066CC] hover:text-[#005cba] hover:underline px-0 py-0 rounded-none inline-block font-normal",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
