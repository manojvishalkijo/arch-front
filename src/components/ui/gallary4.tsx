"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Carousel, type CarouselApi, CarouselContent, CarouselItem } from "@/components/ui/carousel"

export interface Gallery4Item {
  id: string
  title: string
  description: string
  href: string
  image: string
}

export interface Gallery4Props {
  items: Gallery4Item[]
}

const data: Gallery4Item[] = [
  {
    id: "shadcn-ui",
    title: "shadcn/ui: Building a Modern Component Library",
    description:
      "Explore how shadcn/ui revolutionized React component libraries by providing a unique approach to component distribution and customization.",
    href: "https://ui.shadcn.com",
    image: "https://images.unsplash.com/photo-1551250928-243dc937c49d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    id: "tailwind",
    title: "Tailwind CSS: The Utility-First Revolution",
    description: "Discover how Tailwind CSS transformed the way developers style their applications.",
    href: "https://tailwindcss.com",
    image: "https://images.unsplash.com/photo-1551250928-e4a05afaed1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  // Add more items as needed
]

const Gallery4 = ({ items = data }: Gallery4Props) => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (!carouselApi) {
      return;
    }

    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev())
      setCanScrollNext(carouselApi.canScrollNext())
      setCurrentSlide(carouselApi.selectedScrollSnap())
    }

    updateSelection()
    carouselApi.on("select", updateSelection)
    return () => {
      carouselApi.off("select", updateSelection)
    }
  }, [carouselApi])

  return (
    <div className="w-full relative">
      {/* Navigation buttons */}
      <div className="absolute top-4 right-4 z-10 hidden gap-2 md:flex">
        <Button
          size="icon"
          variant="ghost"
          onClick={() => carouselApi?.scrollPrev()}
          disabled={!canScrollPrev}
          className="disabled:pointer-events-auto bg-background/80 backdrop-blur-sm"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => carouselApi?.scrollNext()}
          disabled={!canScrollNext}
          className="disabled:pointer-events-auto bg-background/80 backdrop-blur-sm"
        >
          <ArrowRight className="size-5" />
        </Button>
      </div>

      {/* Carousel */}
  <Carousel
  setApi={setCarouselApi}
  opts={{ breakpoints: { "(max-width: 768px)": { dragFree: true } } }}
>
  <CarouselContent className="flex gap-50 px-20"> {/* px-0 ensures no padding */}
    {items.map((item, index) => (
      <CarouselItem
        key={item.id}
        className={`flex-shrink-0 max-w-[380px] ${index === 0 ? "" : ""} ${index === items.length - 1 ? "" : ""}`}
      >
        <a href={item.href} className="group rounded-xl">
          <div className="group relative h-full min-h-[27rem] max-w-full overflow-hidden rounded-xl md:aspect-[5/4] lg:aspect-[16/9]">
            <img
              src={item.image || "/placeholder.svg"}
              alt={item.title}
              className="absolute h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 h-full bg-[linear-gradient(hsl(var(--primary)/0),hsl(var(--primary)/0.4),hsl(var(--primary)/0.8)_100%)] mix-blend-multiply" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 text-primary-foreground md:p-8">
              <div className="mb-2 pt-4 text-xl font-semibold md:mb-3 md:pt-4 lg:pt-4">{item.title}</div>
              <div className="mb-8 line-clamp-2 md:mb-12 lg:mb-9">{item.description}</div>
              <div className="flex items-center text-sm">
                Read more <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </a>
      </CarouselItem>
    ))}
  </CarouselContent>
</Carousel>



      {/* Pagination dots */}
      <div className="mt-8 flex justify-center gap-2">
        {items.map((_, index) => (
          <button
            key={index}
            className={`h-2 w-2 rounded-full transition-colors ${
              currentSlide === index ? "bg-primary" : "bg-primary/20"
            }`}
            onClick={() => carouselApi?.scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export { Gallery4 }
