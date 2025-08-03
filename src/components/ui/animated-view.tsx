"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface AnimatedViewProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  once?: boolean
  margin?: string
  amount?: number
}

const AnimatedView = React.forwardRef<HTMLDivElement, AnimatedViewProps>(
  ({ children, className, once = true, margin = "0px", amount = 0.2, ...props }, ref) => {
    const [isInView, setIsInView] = React.useState(false)
    const internalRef = React.useRef<HTMLDivElement | null>(null)

    React.useEffect(() => {
      const el = internalRef.current
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsInView(true)
            if (once) {
              observer.unobserve(el)
            }
          } else {
            if (!once) {
              setIsInView(false)
            }
          }
        },
        { rootMargin: margin, threshold: amount }
      )

      observer.observe(el)

      return () => observer.disconnect()
    }, [once, margin, amount])
    
    // Set internal ref and forwarded ref
    const setRefs = (node: HTMLDivElement | null) => {
      internalRef.current = node
      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    }

    return (
      <div ref={setRefs} data-state={isInView ? "open" : "closed"} className={cn(className, 'transition-opacity opacity-0 data-[state=open]:opacity-100')} {...props}>
        {children}
      </div>
    )
  }
)

AnimatedView.displayName = "AnimatedView"

export { AnimatedView }
