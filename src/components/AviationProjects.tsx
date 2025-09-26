import Image from "next/image"

interface ProjectCard {
  type: "Press Release" | "News" | "Project"
  title: string
  date?: string
  location?: string
  image: string
}

const projects: ProjectCard[] = [
  {
    type: "Press Release",
    title: "New Arrivals and Departures Hall Coming to Austin-Bergstrom International Airport",
    date: "14 Aug 2025",
    image: "/modern-airport-terminal-exterior.jpg",
  },
  {
    type: "News",
    title: "SOM Unveils Design for New N'Djili International Airport Terminal in Kinshasa",
    date: "22 Jul 2025",
    image: "/airport-terminal-design-rendering.jpg",
  },
  {
    type: "Press Release",
    title: "New Renderings Revealed as Concourse D at O'Hare International Airport Breaks Ground",
    date: "18 Aug 2025",
    image: "/airport-concourse-aerial-view.jpg",
  },
  {
    type: "Project",
    title: "Toronto Pearson International Airport – Terminal 1",
    location: "Toronto, Ontario, Canada",
    image: "/toronto-pearson-airport-terminal.jpg",
  },
]

interface AviationProjectsProps {
  className?: string
}

export default function AviationProjects({ className = "" }: AviationProjectsProps) {
  return (
    <section className={`bg-white py-16 px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer">
              {/* Project image */}
              <div className="relative aspect-[4/3] mb-4 overflow-hidden rounded-lg">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Project details */}
              <div className="space-y-2">
                <p className="text-sm text-gray-600 uppercase tracking-wide">{project.type}</p>
                <h3 className="text-lg font-medium text-black leading-tight group-hover:text-gray-700 transition-colors">
                  {project.title}
                </h3>
                {project.date && <p className="text-sm text-gray-500">{project.date}</p>}
                {project.location && <p className="text-sm text-gray-500">{project.location}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
