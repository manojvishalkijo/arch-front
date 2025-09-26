import { cn } from "@/lib/utils"

interface OurPurposeProps {
  className?: string
  fontFamily?: string
  fontSize?: string
  lineHeight?: string
}

export default function OurPurpose({
  className,
  fontFamily = "font-sans",
  fontSize = "text-5xl md:text-6xl lg:text-7xl",
  lineHeight = "leading-relaxed",
}: OurPurposeProps) {
  return (
    <section className={cn("bg-white py-16 px-8 relative", className)}>
      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #d1d5db 2.5px, transparent 2px),
            linear-gradient(to bottom, #d1d5db 2.5px, transparent 2px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left side - "Our Purpose" heading */}
          <div className="lg:col-span-3 mb-4 lg:mb-0">
            <h2 className="text-sm font-medium text-black tracking-wide">Our Purpose</h2>
          </div>

          {/* Right side - Main content */}
          <div className="lg:col-span-9">
            <div className={cn("text-black font-light", fontFamily, fontSize, lineHeight)}>
              <p className="text-balance">
                We are a collective of{" "}
                <span className="underline decoration-2 underline-offset-4">
                  architects, designers, engineers, and planners
                </span>{" "}
                <span className="underline decoration-2 underline-offset-4">working together</span> to build a better{" "}
                <span className="underline decoration-2 underline-offset-4">future</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
