  "use client";

  import { Button } from "@/components/ui/button";
  import { FloatingDock } from "@/components/ui/FloatingDock";
  import { IconHome } from "@tabler/icons-react";

  import {
    IconBuildingSkyscraper,  // Projects
    IconTools,               // Services
    IconUser,                // About
    IconPhoto,               // Gallery
  } from "@tabler/icons-react";

  export default function Navbar() {
    const dockLinks = [
      { title: "Home", icon: IconHome, href: "/home" },
      { title: "Services", icon: IconTools, href: "#services" },
    { title: "About", icon: IconUser, href: "#About" },
    { title: "Gallery", icon: IconPhoto, href: "#gallery" },
    ];

    return (
      <nav className="flex items-center justify-between px-6 py-4 lg:px-12">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="bg-slate-100 px-3 py-2 rounded">
            <span className="text-slate-900 font-bold text-sm">ARCH</span>
          </div>
          <div>
            <div className="text-white font-bold text-lg">STUDIO</div>
            <div className="text-white text-sm">2025</div>
          </div>
        </div>

        {/* Floating Dock */}
        <div className="flex items-center justify-center w-full max-w-[480px] h-16 p-2 bg-white/5 rounded-xl space-x-4">
          <FloatingDock
            items={dockLinks}
            desktopClassName="flex items-center justify-between w-full h-full gap-5"
          />
        </div>

        {/* Contact Button */}
        <Button
          variant="outline"
          className="bg-transparent border-white text-white hover:bg-white hover:text-black transition-all duration-300"
        >
          Contact Us →
        </Button>
      </nav>
    );
  }
