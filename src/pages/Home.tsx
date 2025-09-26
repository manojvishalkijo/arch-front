    "use client";
import { Instagram, Facebook, Linkedin } from "lucide-react";
import { Building, Sofa, Map, Leaf, Hammer, Lamp, BarChart3, FileText, Box, ArrowRight } from 'lucide-react';


    import React from "react";
    import { cn } from "@/lib/utils";
    import TextType from "@/components/TextType";
    import Navbar from "@/components/Navbar";
    import TextTy from "@/components/TextTy";  
    import { ParallaxScroll } from "@/components/ui/parllaxscroll";
    import { Gallery4Demo } from "@/components/gallary4demo";
import VideoCard from "@/components/VideoCard";

    import Lenis from "@studio-freight/lenis";
    import { ZoomParallax } from "@/components/zoomparallax";
    import OurPurpose from "@/components/OurPurpose";
    import AviationProjects from "@/components/AviationProjects";
import { ContactForm } from "@/components/ContactForm";
    export default function HomePage() {
      React.useEffect(() => {
        const lenis = new Lenis();

        function raf(time: number) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
      }, []);


      
       const services = [
    {
      icon: Building,
      title: "ARCHITECTURAL DESIGN"
    },
    {
      icon: Sofa,
      title: "INTERIOR DESIGN"
    },
    {
      icon: Map,
      title: "URBAN PLANNING"
    },
    {
      icon: Leaf,
      title: "LANDSCAPING DESIGN"
    },
    {
      icon: Hammer,
      title: "BUILDING RENOVATION"
    },
    {
      icon: Lamp,
      title: "LIGHTING DESIGN"
    },
    {
      icon: BarChart3,
      title: "FEASIBILITY STUDIES"
    },
    {
      icon: FileText,
      title: "BUILDING CODE"
    },
    {
      icon: Box,
      title: "3D VISUALIZATION"
    }
  ];
      const images = [
        {
          src: "images/bui.jpg",
          alt: "Modern architecture building",
        },
        {
              src: "/images/urban.jpg", // Make sure this file exists in public/images
        alt: "Modern architecture building",
          
        },
        {
          src: "images/build.jpg",
          alt: "Abstract geometric pattern",
        },
        {
          src: "images/archi.jpg",
          alt: "Mountain landscape",
        },
        {
          src: "images/const.jpg",
          alt: "Minimalist design elements",
        },
        {
          src: "images/landscap.jpg",
          alt: "Ocean waves and beach",
        },  
        {
          src: "images/heav.jpg",
          alt: "Forest trees and sunlight",
        },
      ];

    
      return (
        <main className="min-h-screen w-full">
          {/* ✅ Background Video with Overlay */}
          <div className="absolute inset-0 -z-10">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
              poster="https://images.pexels.com/photos/6394554/pexels-photo-6394554.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
            >
              <source
                src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69fab917b6bf2f1a8c3f4b8b6b5b6b5b6&profile_id=164&oauth2_token_id=57447761"
                type="video/mp4"
              />
              <source src="/videos/bg.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/40" />
          </div>

          {/* ✅ Hero Section */}
          <section className="relative z-10 flex flex-col min-h-screen">
         

            <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-12 pb-16 sm:pb-20 text-center sm:text-left">
              <div className="max-w-5xl mx-auto sm:mx-0">
                <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-snug sm:leading-tight mb-6 sm:mb-8">
                  <TextType
                    text={["INNOVATIVE", "CREATIVE", "MODERN", "SUSTAINABLE"]}
                    as="span"
                    className="inline-block"
                    typingSpeed={100}
                    deletingSpeed={50}
                    pauseDuration={2000}
                    initialDelay={1000}
                    loop={true}
                    showCursor={true}
                    cursorCharacter="|"
                    cursorClassName="text-white"
                    startOnVisible={true}
                  />
                  <br />
                  <span className="block">ARCHITECTURE &</span>
                  <span className="block">DESIGN SOLUTIONS</span>
                </h1>
              </div>
            </div>

          </section>

    

      {/* ✅ Content Section on Image */}
      <section className="relative h-screen  lg:bottom-20 flex items-center px-2 lg:px-20 bg-white">
        {/* Background Grid Overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, #d1d5db 2px, transparent 2px),
              linear-gradient(to bottom, #d1d5db 2px, transparent 2px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Button Fixed to Bottom Right */}
        <div className="absolute bottom-10 right-4 lg:bottom-14 lg:right-20">
            <button className="inline-flex items-center px-8 py-3 border-2 border-black rounded-full mt-20 ml-30  text-black font-medium hover:bg-black hover:text-white transition-all duration-300 group">
                Get in touch
                <div className="ml-3 w-6 h-6 bg-black rounded-full flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                  <ArrowRight className="w-3 h-3 text-white group-hover:text-black" />
                </div>
              </button>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-11 w-full">
          {/* Left Column (Section Tagline) */}
          <div className="flex items-start justify-start">
            <p
              className="flex items-center gap-2 text-gray-700 font-medium text-sm px-6 py-4"
              style={{ paddingLeft: "10px", paddingTop: "5px" }}
            >
              <span className="w-3 h-3 sm:text-8 rounded-full bg-yellow-500"></span>
              Our construction zones
            </p>
          </div>

          {/* Middle Column (Main Text) */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-sans font-light text-gray-900 leading-snug">
                            <span className="text-yellow-500 font-sans">
                <TextTy
                    text={[" With extensive expertise "]}
                    as="span"
                    className="inline-block"
                    typingSpeed={100}
                    deletingSpeed={50}
                    pauseDuration={2000}
                    initialDelay={1000}
                    loop={true}
                    showCursor={true}
                    cursorCharacter="|"
                    cursorClassName="text-black"
                    startOnVisible={true}
                  />
              </span>
              in high-end<br /> design and build services,
              <br /> we create 
              luxurious residential,
             professional and leisure
              spaces.{" "}
            </h2>
          </div>
        </div>
      </section>



          {/* ✅ Zoom Parallax Section */}
          <section className="relative w-full">
            <div className="relative flex h-[0vh] items-center justify-center">
              {/* Radial spotlight */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -top-1/2 left-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 rounded-full",
                  "bg-[radial-gradient(ellipse_at_center,--theme(--color-foreground/.1),transparent_50%)]",
                  "blur-[30px]"
                )}
              />
             
            </div>
            <ZoomParallax images={images} />
          </section>
          
         <OurPurpose
        className="bg-white"
        fontFamily="font-sans"
        fontSize="text-5xl md:text-6xl lg:text-7xl"
        lineHeight="leading-tight"
      />
      
       <div className="p-20">
      <VideoCard src="/videos/bu.mp4" /> 
    </div>

<div className="relative m-20 ml-20 mr-18"> {/* <-- adjust margin here to move container */}
  <div className="min-h-screen bg-white p-12 lg:p-12">
    <div className="max-w-8xl mx-auto text-left">
      {/* Header Section */}
      <div className="mb-12 ">
        <h1 className="text-3xl md:text-4xl md:text-7xl  font-sans font-light text-black mb-8">
          Spotlight on Construction
        </h1>

        <div className="max-w-3xl">
          <p className="text-2xl md:text-3xl lg:text-2xl font-sans font-light text-lg text-black leading-relaxed">
            The best airports elevate logistics to poetry. We develop bespoke solutions to meet
            operational requirements, while enhancing passenger experience and expressing an
            authentic sense of place.
          </p>
        </div>
      </div>

      {/* Main Content Section */}

      {/* Footer URL */}
       <div className="min-screen bg-background">
      <Gallery4Demo />
    </div>
    </div>
  </div>
          <div className="w-full flex justify-center">

                    <div className="w-3/4 h-px bg-black"></div>
        </div>
</div>     
    
        {/* Header Section */}
        <div className="mb-16 mr-12 ">
          <div className="flex justify-between items-start mb-8 mr-8">
            
            <div className="max-w-2xl">
              <h1 className="text-3xl md:text-2xl  font-light text-black mb-12 ml-12 leading-tight">
                DREAM. DESIGN. DEVELOP.
              </h1>
              <h2 className="text-3xl md:text-4xl lg:text-7xl font-sans ml-20 font-light text-black mb-8 leading-tight">
                WE MAKE EVEN BOLD DREAMS INTO FINISHED PRODUCTS.
              </h2>
            </div>
            
            <div className="text-right max-w-md">
              <p className="text-3xl md:text-2xl lg:text-3xl font-sans ml-12 mb-20 font-light text-gray-700 leading-relaxed mb-8">
                We make even the wildest architectural dreams into dramatic yet feasible finished products anyone would be proud of.
              </p>
              
              <button className="inline-flex items-center px-8 py-3 border-2 border-black rounded-full mb-20 text-black font-medium hover:bg-black hover:text-white transition-all duration-300 group">
                EXPLORE SERVICES
                <div className="ml-3 w-6 h-6 bg-black rounded-full flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                  <ArrowRight className="w-3 h-3 text-white group-hover:text-black" />
                </div>
              </button>
            </div>
          </div>
          </div>
          
          {/* Divider Line */}'
          <div className="w-full flex justify-center">

                    <div className="w-3/4 h-px bg-black"></div>
        </div>

           

           
      <div className="min-h-screen bg-white overflow-hidden">
      {/* Project Showcase */}
      <div className="relative group">
        {/* Header */}
        <div className="flex justify-between items-center px-12 py-8 transform transition-all duration-700 group-hover:translate-y-[-2px]">
          <h1 className="text-xl font-light text-black tracking-wide">
            SERENITY SUITES - COASTAL RESORT
          </h1>
          <div className="flex space-x-8">
            <span className="text-sm font-light text-gray-600 tracking-wider hover:text-black transition-colors duration-300">HOSPITALITY</span>
            <span className="text-sm font-light text-gray-600 tracking-wider hover:text-black transition-colors duration-300">ARCHITECTURE</span>
          </div>
        </div>

        {/* Main Image */}
        <div className="relative h-[70vh] overflow-hidden group-hover:shadow-2xl transition-shadow duration-500">
          <img 
            src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
            alt="Modern white architecture building with geometric balconies"
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
        </div>

        {/* Bottom Info */}
        <div className="flex justify-between items-end px-12 py-8 transform transition-all duration-700 group-hover:translate-y-[-2px]">
          <div className="space-y-2">
            <div className="text-xs font-light text-gray-500 tracking-widest uppercase">
              YEAR
            </div>
            <div className="text-lg font-light text-black transform transition-all duration-300 hover:translate-x-1">
              2023
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-xs font-light text-gray-500 tracking-widest uppercase">
              LOCATION
            </div>
            <div className="text-lg font-light text-black transform transition-all duration-300 hover:translate-x-1">
              Pacific Shores, California, USA
            </div>
          </div>

          
        </div>
      
          <div className="w-full flex justify-center">

                    <div className="w-3/4 h-px bg-black"></div>
        </div>
      </div>
      </div>

      <div className="min-h-screen bg-white overflow-hidden">
      {/* Project Showcase */}
      <div className="relative group">
        {/* Header */}
        <div className="flex justify-between items-center px-12 py-8 transform transition-all duration-700 group-hover:translate-y-[-2px]">
          <h1 className="text-xl font-light text-black tracking-wide">
            SERENITY SUITES - COASTAL RESORT
          </h1>
          <div className="flex space-x-8">
            <span className="text-sm font-light text-gray-600 tracking-wider hover:text-black transition-colors duration-300">HOSPITALITY</span>
            <span className="text-sm font-light text-gray-600 tracking-wider hover:text-black transition-colors duration-300">ARCHITECTURE</span>
          </div>
        </div>

        {/* Main Image */}
        <div className="relative h-[70vh] overflow-hidden group-hover:shadow-2xl transition-shadow duration-500">
          <img 
            src="https://framerusercontent.com/images/5FXqnLXRsByI0LcvscZSAlbvkC8.jpg?scale-down-to=2048&width=2912&height=1666" 
            alt="Modern white architecture building with geometric balconies"
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
        </div>

        {/* Bottom Info */}
        <div className="flex justify-between items-end px-12 py-8 transform transition-all duration-700 group-hover:translate-y-[-2px]">
          <div className="space-y-2">
            <div className="text-xs font-light text-gray-500 tracking-widest uppercase">
              YEAR
            </div>
            <div className="text-lg font-light text-black transform transition-all duration-300 hover:translate-x-1">
              2023
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-xs font-light text-gray-500 tracking-widest uppercase">
              LOCATION
            </div>
            <div className="text-lg font-light text-black transform transition-all duration-300 hover:translate-x-1">
              Pacific Shores, California, USA
            </div>
          </div>

          
        </div>
      
          <div className="w-full flex justify-center">

                    <div className="w-3/4 h-px bg-black"></div>
        </div>
      </div>

      

      {/* Second Project Showcase */}
      <div className="relative group">
        {/* Header */}
        <div className="flex justify-between items-center px-12 py-8 transform transition-all duration-700 group-hover:translate-y-[-2px]">
          <h1 className="text-xl font-light text-black tracking-wide">
            URBAN OASIS - RESIDENTIAL COMPLEX
          </h1>
          <div className="flex space-x-8">
            <span className="text-sm font-light text-gray-600 tracking-wider hover:text-black transition-colors duration-300">RESIDENTIAL</span>
            <span className="text-sm font-light text-gray-600 tracking-wider hover:text-black transition-colors duration-300">URBAN DESIGN</span>
          </div>
        </div>

        {/* Main Image */}
        <div className="relative h-[70vh] overflow-hidden group-hover:shadow-2xl transition-shadow duration-500">
          <img 
            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
            alt="Modern residential building with glass facades"
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
          
          {/* Animated overlay elements */}
          <div className="absolute top-8 left-8 w-16 h-16 border border-white opacity-0 group-hover:opacity-60 transform translate-x-[-20px] group-hover:translate-x-0 transition-all duration-700 delay-200"></div>
          <div className="absolute bottom-8 right-8 w-12 h-12 border border-white opacity-0 group-hover:opacity-40 transform translate-x-[20px] group-hover:translate-x-0 transition-all duration-700 delay-300"></div>
        </div>

        {/* Bottom Info */}
        <div className="flex justify-between items-end px-12 py-8 transform transition-all duration-700 group-hover:translate-y-[-2px]">
          <div className="space-y-2">
            <div className="text-xs font-light text-gray-500 tracking-widest uppercase">
              YEAR
            </div>
            <div className="text-lg font-light text-black transform transition-all duration-300 hover:translate-x-1">
              2024
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-xs font-light text-gray-500 tracking-widest uppercase">
              LOCATION
            </div>
            <div className="text-lg font-light text-black transform transition-all duration-300 hover:translate-x-1">
              Downtown District, New York, USA
            </div>
          </div>

       
        </div>
      
          <div className="w-full flex justify-center">

                    <div className="w-3/4 h-px bg-black"></div>
        </div>
       
      </div>

      </div>


       <section 
        className="relative w-full h-screen min-h-[600px] overflow-hidden"
        data-testid="hero-banner-section"
      >
        {/* Blueprint Pattern Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-repeat" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        {/* Left Building Image - Top Left Corner */}
        <div 
          className="absolute top-4 left-4 md:top-8 md:left-8 transform -rotate-12 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 overflow-hidden rounded-lg shadow-2xl opacity-85"
          style={{ 
            maxWidth: 'min(10rem, 25vw, 20vh)', 
            maxHeight: 'min(10rem, 25vw, 20vh)' 
          }}
          data-testid="image-left-building"
        >
           <img 
            src="/images/csv.jpg"
            alt="Modern glass building architecture" 
            className="w-full h-full object-cover"
          />
         
        </div>

        {/* Right Building Image - Bottom Right Corner */}
        <div 
          className="absolute bottom-4 right-4 md:bottom-8 md:right-8 transform rotate-12 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 overflow-hidden rounded-lg shadow-2xl opacity-85"
          style={{ 
            maxWidth: 'min(10rem, 25vw, 20vh)', 
            maxHeight: 'min(10rem, 25vw, 20vh)' 
          }}
          data-testid="image-right-building"
        >
           <img 
            src="/images/ms.jpg"
            alt="Modern residential building" 
            className="w-full h-full object-cover"
          />
         
        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-white/60"></div>

        {/* Center Text Content */}
        <div className="relative z-10 flex items-center justify-center h-full px-8">
          <div className="max-w-9xl text-center">
            <h1 
              className="text-8xl md:text-7xl lg:text-10xl font-sans ml-20 font-light text-black leading-tight tracking-tight"
              data-testid="text-hero-quote"
            >
              "WE BUILD MORE THAN STRUCTURES - WE DESIGN CUSTOMIZED EXPERIENCES TUNED TO YOUR ASPIRATIONS."
            </h1>
           <button className="inline-flex items-center px-8 py-3 border-2 border-black rounded-full mt-20 ml-30  text-black font-medium hover:bg-black hover:text-white transition-all duration-300 group">
                VIEW OUR GALLARY
                <div className="ml-3 w-6 h-6 bg-black rounded-full flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                  <ArrowRight className="w-3 h-3 text-white group-hover:text-black" />
                </div>
              </button>
          </div>
        </div>
      </section>
     
 
     <div className="relative bg-white-50">
  <ContactForm />
</div>

           
      {/* Project Showcase */}
        {/* Header */}
        
           <footer className="bg-black text-white">
      {/* Main footer content */}
      <div className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
            {/* Navigation Links */}
            <div className="lg:col-span-3 lg:pr-12">
              <nav className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-yellow-400"></div>
                  <a href="#" className="text-xl font-normal text-white hover:text-yellow-400 transition-colors">
                    Home
                  </a>
                </div>
                <a href="#" className="block text-xl text-gray-400 hover:text-yellow-400 transition-colors">
                  Services
                </a>
                <a href="#" className="block text-xl text-white hover:text-yellow-400 transition-colors">
                  Work
                </a>
                <a href="#" className="block text-xl text-gray-400 hover:text-yellow-400 transition-colors">
                  About
                </a>
                <a href="#" className="block text-xl text-gray-400 hover:text-yellow-400 transition-colors">
                  Contact
                </a>
              </nav>
            </div>

            <div className="hidden lg:block lg:col-span-1">
              <div className="h-full w-px bg-gray-700 mx-auto"></div>
            </div>

            {/* Contact Information and Locations */}
            <div className="lg:col-span-8 lg:pl-6">
              <div className="space-y-8">
                {/* Contact Info at top */}
                <div className="space-y-4">
                  <p className="text-lg text-white">(+351) 212 071 122</p>
                  <p className="text-lg text-white">info@wallnut.pt</p>
                </div>

                {/* Locations in two columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-base font-normal text-gray-400 mb-3">Lisbon</h3>
                    <p className="text-base text-white leading-relaxed">
                      Rua Nova do Almada 59, 3.º Andar,
                      <br />
                      1200-288 Lisboa, Portugal
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-normal text-gray-400 mb-3">São Paulo</h3>
                    <p className="text-base text-white leading-relaxed">
                      Av. Paulista, 1374, 11.º Andar - 104,
                      <br />
                      01310-100 São Paulo, Brazil
                    </p>
                  </div>
                </div>

                {/* Social Media Icons at bottom */}
                <div className="flex gap-4 pt-4">
                  <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                    <Facebook className="h-6 w-6" />
                  </a>
                  <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                    <Linkedin className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

  

      {/* Bottom section */}
      <div className="border-t border-gray-800">
        <div className="px-6 py-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white">
                  <div className="h-3 w-3 rounded-full bg-white"></div>
                </div>
                <div>
                  <div className="text-xl font-bold text-yellow-400">WALLNUT</div>
                  <div className="text-xs text-gray-400 tracking-wider">DESIGN + BUILD</div>
                </div>
              </div>

              {/* Copyright */}
              <div className="text-sm text-gray-400">Copyright © WALLNUT 2024</div>

              {/* Links */}
              <div className="flex items-center gap-6 text-sm">
                <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                  Cookie Policy
                </a>
                <span className="text-gray-400">Made by Forwwward</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
        </main>
      );
    }
