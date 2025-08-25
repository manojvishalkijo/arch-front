import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="/placeholder.jpg?height=1080&width=1920&query=modern architecture building design interior"
      >
        <source
          src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69fab917b6bf2f1a8c3f4b8b6b5b6b5b6&profile_id=164&oauth2_token_id=57447761"
          type="video/mp4"
        />
        <source
          src="/videos/bg.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation */}
        <nav className="flex items-center justify-between px-6 py-4 lg:px-12">
          <div className="flex items-center gap-4">
            <div className="bg-slate-100 px-3 py-2 rounded">
              <span className="text-slate-900 font-bold text-sm">ARCH</span>
            </div>
            <div>
              <div className="text-white font-bold text-lg">STUDIO</div>
              <div className="text-white text-sm">2025</div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="hidden lg:flex items-center gap-12">
            <a href="#" className="text-white/90 hover:text-white transition-colors">
              About
            </a>
            <div className="flex items-center gap-1 text-white/90 hover:text-white transition-colors cursor-pointer">
              <span>Projects</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1 text-white/90 hover:text-white transition-colors cursor-pointer">
              <span>Services</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <a href="#" className="text-white/90 hover:text-white transition-colors">
              Portfolio
            </a>
            <a href="#" className="text-white/90 hover:text-white transition-colors">
              Contact
            </a>
          </div>

          <Button
            variant="outline"
            className="bg-transparent border-white text-white hover:bg-white hover:text-black transition-all duration-300"
          >
            Get Quote →
          </Button>
        </nav>

        {/* Hero Content */}
        <div className="flex-1 flex flex-col justify-center px-6 lg:px-12 pb-20">
          <div className="max-w-6xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight mb-8">
              INNOVATIVE
              <br />
              ARCHITECTURE &
              <br />
              DESIGN SOLUTIONS
            </h1>
          </div>
        </div>

        {/* Event Details */}
        <div className="flex justify-between items-end px-6 lg:px-12 pb-8">
          <div className="text-white">
            <div className="text-lg font-medium">Est. 2015</div>
          </div>
          <div className="text-white">
            <div className="text-lg font-medium">Global Practice</div>
          </div>
        </div>
      </div>
    </div>
  )
}
