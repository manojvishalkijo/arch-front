"use client";
import React from "react";
import { Helmet } from "react-helmet";
    import TextTy from "@/components/TextTy";  
import { ArrowRight } from "lucide-react";
const About = () => {
  return (
    <div className="min-h-screen">
      {/* About Us Section */}
      <section className="bg-black flex items-center justify-center px-8 py-20">
        <div className="max-w-4xl w-full flex flex-col md:flex-row items-center gap-10">
          
          {/* Left: Heading */}
          <div className="flex-1 text-left">
            <h2 className="text-4xl font-bold text-white ml-1 ">About Us</h2>
          </div>

          {/* Right: Paragraph */}
          <div className="flex-1 text-right">
            <p className="text-xl text-gray-300">
                      <h2 className="text-3xl md:text-6xl lg:text-2xl font-sans font-light text-white-900 leading-snug">

              Meet the Squad Behind the Architectural Marvels - We're the Creative Crafters at Verdant, where innovation meets blueprints with a touch of flair! Join us in weaving architectural dreams with a dash of personality and passion!
              </h2>
            </p>
          </div>

        </div>
      </section>

      {/* Image Card Section */}
     {/* Image Hero Section */}
<section className="flex items-center justify-center px-0 py-0">
  <div className="w-full">
    <div className="relative overflow-hidden shadow-xl">
      <img
        src="/images/Hero_About.jpg"
        alt="Architecture"
        className="w-full h-[600px] object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center"></div>
    </div>
  </div>
</section>

{/* Content Section - Overlapping */}
<section className="relative -mt-20 flex items-center px-8 lg:px-22 bg-white py-16">
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-11 w-full">
    {/* Left Column (Optional Tagline/Empty for now) */}
    <div className="flex items-start justify-start"></div>

    {/* Middle Column (Main Text) */}
    <div className="lg:col-span-2 text-center lg:text-left">
      <h2 className="text-3xl md:text-6xl lg:text-4xl font-sans font-light text-gray-900 leading-snug">
        We are a collective of architects, designers, engineers,<br /> design and build services,
        <br /> and planners working together to build a better future.
      </h2>
    </div>
  </div>
</section>

<section className="flex items-center justify-center px-10 py-16 bg-white">
  <div className="w-full max-w-6xl">
    <div className="relative overflow-hidden  shadow-lg">
      <img
        src="/images/sf.jpg"
        alt="Team working on architecture"
        className="w-full h-[600px] object-cover"
      />
      {/* Optional overlay with text */}
      
    </div>
  </div>
</section>

    </div>
  );
};

export default About;
