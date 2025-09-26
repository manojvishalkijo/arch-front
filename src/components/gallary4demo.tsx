import { Gallery4, type Gallery4Props } from "@/components/ui/gallary4"

const demoData: Gallery4Props = {
  items: [
    {
      id: "modern-residence",
      title: "Modern Residential Complex",
      description:
        "A stunning 50-unit residential complex featuring sustainable design principles, energy-efficient systems, and contemporary architectural elements that blend seamlessly with the natural landscape.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "commercial-tower",
      title: "Downtown Commercial Tower",
      description:
        "A 40-story mixed-use tower in the heart of downtown, combining office spaces, retail, and luxury condominiums with state-of-the-art smart building technology.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "cultural-center",
      title: "Community Cultural Center",
      description:
        "An award-winning cultural center that serves as a hub for arts, education, and community gatherings, featuring flexible spaces and innovative acoustic design.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "sustainable-office",
      title: "Green Office Campus",
      description:
        "A LEED Platinum certified office campus that demonstrates our commitment to sustainable architecture through renewable energy systems and biophilic design elements.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      id: "luxury-hotel",
      title: "Boutique Luxury Hotel",
      description:
        "An intimate 120-room boutique hotel that combines local architectural traditions with modern luxury amenities, creating a unique hospitality experience.",
      href: "#",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ],
}

function Gallery4Demo() {
  return <Gallery4 {...demoData} />
}

export { Gallery4Demo }
