import { motion } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const projects = [
  {
    id: 1,
    title: "Modern Otthon Vezetékezés",
    category: "Lakossági",
    image: "https://images.unsplash.com/photo-1467733238130-bb6846885316?w=600&q=80",
    alt: "Lakossági villanyszerelés Budapest",
  },
  {
    id: 2,
    title: "Kereskedelmi Épület",
    category: "Kereskedelmi",
    image: "https://images.unsplash.com/photo-1765124540474-af431bb5c281?w=600&q=80",
    alt: "Kereskedelmi villanyszerelés Budapest",
  },
  {
    id: 3,
    title: "Elektromos Autó Töltőállomás",
    category: "Speciális",
    image: "https://images.unsplash.com/photo-1593941707874-ef25b8b4a92b?w=600&q=80",
    alt: "Elektromos autó töltő telepítés Budapest",
  },
  {
    id: 4,
    title: "Elektromos Panel Felújítás",
    category: "Lakossági",
    image: "https://images.unsplash.com/photo-1763300923263-d99f6e9790a7?w=600&q=80",
    alt: "Elektromos panel felújítás Budapest",
  },
];

export function ProjectsGallery() {
  return (
    <section className="py-20 bg-background" id="projects">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Legutóbbi Munkáink
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-muted-foreground"
          >
            Minőségi kivitelezés Budapesten és Pest megyében
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative group overflow-hidden rounded-lg border-2 border-transparent hover:border-[var(--vie-gold)] transition-all duration-300 ${index === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
            >
              <div className="relative aspect-square overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--vie-charcoal)] via-[var(--vie-charcoal)]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="inline-block px-3 py-1 bg-[var(--vie-gold)]/20 backdrop-blur-sm border border-[var(--vie-gold)]/30 rounded-full text-xs mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold">{project.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
