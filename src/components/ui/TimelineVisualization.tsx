import React, { useEffect, useState, useRef } from 'react';

const carouselData = [
  {
    title: "Reality capture",
    description: "Using advanced tools like laser scanning and photogrammetry, we precisely capture your project's environment, laying the foundation for a design that seamlessly integrates with the real world.",
    image: "/lovable-uploads/164c37a0-a5e1-4789-882e-be954a88fc64.png"
  },
  {
    title: "Data driven", 
    description: "Our cutting-edge dashboards transform captured data into actionable insights, empowering us to refine the model with precision and collaborate efficiently at every stage of your project.",
    image: "/lovable-uploads/687385dd-92cf-43b0-ba8a-444a0c53bbca.png"
  },
  {
    title: "Immersive\nvisualisation",
    description: "Step into your project with immersive VR walkthroughs or use AR tools to feel the design on-site—ensuring you're always connected to the vision.",
    image: "/lovable-uploads/517734ab-8730-4762-86fb-59b7241a8169.png"
  },
  {
    title: "Built reality", 
    description: "Every step of our process leads to this moment—the realization of your project as a tangible space. Experience the seamless transformation from digital vision to a crafted environment.",
    image: "/lovable-uploads/89c0511a-48a9-4660-95bf-dd45eea370af.png"
  }
];

const TimelineVisualization = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [timelineOffset, setTimelineOffset] = useState(0);
  const [cardsOffset, setCardsOffset] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const totalSlides = carouselData.length;

  useEffect(() => {
    let animationId: number;
    let startTime: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      
      // Auto-advance slides every 3 seconds
      const slideIndex = Math.floor((elapsed / 3000)) % totalSlides;
      setActiveSlide(slideIndex);
      
      // Only animate background elements automatically when not using scroll
      if (!isInView) {
        const progress = (elapsed % 10000) / 10000; // 10-second cycle
        const timelineMaxOffset = window.innerWidth * 0.5;
        setTimelineOffset(progress * timelineMaxOffset);
      }
      
      animationId = requestAnimationFrame(animate);
    };

    // Intersection Observer to detect when timeline section is in view
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    // Scroll handler for card movement when in view
    const handleScroll = () => {
      if (!isInView || !containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress within the timeline section
      const sectionProgress = Math.max(0, Math.min(1, 
        (windowHeight - rect.top) / (windowHeight + rect.height)
      ));
      
      // Slow horizontal movement for cards based on scroll
      const maxOffset = window.innerWidth * 1.2;
      setCardsOffset(sectionProgress * maxOffset);
      
      // Timeline grid movement
      const timelineMaxOffset = window.innerWidth * 0.8;
      setTimelineOffset(sectionProgress * timelineMaxOffset);
    };

    window.addEventListener('scroll', handleScroll);
    animationId = requestAnimationFrame(animate);
    
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [totalSlides, isInView]);

  const currentSlide = carouselData[activeSlide];

  return (
    <div className="relative bg-white h-screen overflow-hidden">
      {/* Animated Timeline Grid Background */}
      <div className="absolute bottom-0 left-0 right-0 h-96 overflow-hidden pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.08] transition-transform duration-75 ease-linear will-change-transform"
          style={{
            transform: `translateX(-${timelineOffset}px)`,
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
            width: '300%',
            height: '100%'
          }}
        />
      </div>

      {/* Picture it Header - Top Right with Grid Integration */}
      <div className="absolute top-8 right-8 z-50">
        <div className="flex items-center gap-3">
          <div 
            className="w-3 h-3 bg-orange-500 rounded-full shadow-lg transition-transform duration-150 ease-linear will-change-transform"
            style={{ 
              transform: `translateX(-${timelineOffset * 0.1}px)`
            }}
          />
          <div 
            className="h-0.5 bg-orange-400/60 transition-all duration-150 ease-linear will-change-transform"
            style={{ 
              width: `${Math.min(150 + timelineOffset * 0.15, 300)}px`,
              transform: `translateX(-${timelineOffset * 0.05}px)`
            }}
          />
          <span className="text-gray-800 font-medium tracking-wide">Picture it</span>
        </div>
      </div>

      {/* Main Content Container */}
      <div ref={containerRef} className="h-full relative">
        {/* Text Content - Centered */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="w-full max-w-7xl mx-auto px-12">
            
            {/* Text Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-16">
              {/* Left Side - Title */}
              <div className="transition-all duration-1000 ease-out">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-light leading-tight text-gray-900 whitespace-pre-line tracking-tight">
                  {currentSlide.title}
                </h1>
              </div>

              {/* Right Side - Description */}
              <div className="flex items-center transition-all duration-1000 ease-out">
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-lg font-light">
                  {currentSlide.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Scrolling Cards Container */}
        <div className="absolute bottom-40 left-0 right-0 h-48 overflow-hidden z-20">
          <div 
            className="flex gap-8 transition-transform duration-150 ease-linear will-change-transform"
            style={{ 
              transform: `translateX(-${cardsOffset}px)`,
              width: 'max-content'
            }}
          >
            {/* Generate smaller cards for all slides */}
            {[...Array(3)].map((_, setIndex) =>
              carouselData.map((slide, slideIndex) =>
                Array.from({ length: 2 }, (_, imageIndex) => (
                  <div
                    key={`${slideIndex}-${setIndex}-${imageIndex}`}
                    className="w-64 h-40 bg-white rounded-xl shadow-lg overflow-hidden flex-shrink-0 transform hover:scale-105 transition-all duration-500 border border-gray-100 hover:shadow-xl"
                    style={{
                      boxShadow: '0 20px 40px -12px rgba(0, 0, 0, 0.1), 0 8px 8px -5px rgba(0, 0, 0, 0.04)'
                    }}
                  >
                    <img 
                      src={slide.image}
                      alt={`${slide.title.replace('\n', ' ')} - Card ${imageIndex + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                ))
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineVisualization;