import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Home, Building2, Sparkles, Sun, Zap, Check } from "lucide-react";

const categories = [
  { id: "all", label: "All Projects", icon: Zap },
  { id: "residential", label: "Residential", icon: Home },
  { id: "commercial", label: "Commercial", icon: Building2 },
  { id: "specialty", label: "Specialty", icon: Sparkles },
  { id: "solar", label: "Solar", icon: Sun },
];

const projects = [
  {
    id: 1,
    title: "Modern Home Rewiring",
    category: "residential",
    location: "Victoria, BC",
    description: "Complete electrical rewiring of a 3,500 sq ft heritage home with smart home integration and energy-efficient upgrades.",
    image: "https://images.unsplash.com/photo-1767514536570-83d70c024247?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwaW5zdGFsbGF0aW9uJTIwcHJvamVjdHxlbnwxfHx8fDE3NzEwNTk0Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Smart Home System", "LED Lighting", "Panel Upgrade", "EV Charger"],
    year: "2025"
  },
  {
    id: 2,
    title: "Solar Panel Installation",
    category: "solar",
    location: "Nanaimo, BC",
    description: "15kW solar panel system installation with battery storage and grid-tie integration for maximum energy independence.",
    image: "https://images.unsplash.com/photo-1668097613572-40b7c11c8727?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMGluc3RhbGxhdGlvbnxlbnwxfHx8fDE3NzEwNTk0Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["15kW System", "Battery Storage", "Grid-Tie", "Monitoring System"],
    year: "2025"
  },
  {
    id: 3,
    title: "Commercial Lighting Upgrade",
    category: "commercial",
    location: "Duncan, BC",
    description: "Energy-efficient LED lighting installation for 20,000 sq ft office building with automated controls and emergency lighting.",
    image: "https://images.unsplash.com/photo-1762144637370-37533eccb564?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaWdodGluZyUyMGluc3RhbGxhdGlvbnxlbnwxfHx8fDE3NzEwMTYxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["LED Retrofit", "Motion Sensors", "Emergency Lighting", "40% Energy Savings"],
    year: "2024"
  },
  {
    id: 4,
    title: "Electrical Panel Upgrade",
    category: "residential",
    location: "Courtenay, BC",
    description: "200A service upgrade with modern breaker panel, whole-home surge protection, and additional circuits for future expansion.",
    image: "https://images.unsplash.com/photo-1714322148068-923f9f9bfc1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwcGFuZWwlMjB1cGdyYWRlfGVufDF8fHx8MTc3MTA1OTQ3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["200A Service", "Surge Protection", "Arc Fault Breakers", "Aluminum Remediation"],
    year: "2024"
  },
  {
    id: 5,
    title: "Smart Home Automation",
    category: "specialty",
    location: "Victoria, BC",
    description: "Comprehensive home automation system including lighting control, climate management, security integration, and voice control.",
    image: "https://images.unsplash.com/photo-1679356505858-bf4129177392?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc3MDk5MTQ5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Lighting Control", "Climate Automation", "Security Integration", "Voice Control"],
    year: "2024"
  },
  {
    id: 6,
    title: "Restaurant Kitchen Electrical",
    category: "commercial",
    location: "Victoria, BC",
    description: "Complete electrical installation for commercial kitchen including three-phase power, ventilation systems, and equipment circuits.",
    image: "https://images.unsplash.com/photo-1467733238130-bb6846885316?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2lhbiUyMHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcxMDIyMDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: ["Three-Phase Power", "Commercial Equipment", "Ventilation", "Code Compliance"],
    year: "2024"
  },
];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProjects = selectedCategory === "all" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--vie-gold)]/10 via-background to-[var(--vie-dusty-teal)]/10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-4 bg-[var(--vie-gold)]/10 text-[var(--vie-gold)] border-[var(--vie-gold)]/20">
              Our Work
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Featured{" "}
              <span className="text-[var(--vie-gold)]">Projects</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore our portfolio of successful electrical installations across Vancouver Island.
              From residential upgrades to commercial projects and specialty installations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={selectedCategory === category.id ? "bg-[var(--vie-gold)] hover:bg-[var(--vie-gold)]/90 text-black" : ""}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {category.label}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="group h-full overflow-hidden hover:shadow-2xl transition-all duration-300">
                    <div className="relative h-64 overflow-hidden">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Badge className="absolute top-4 right-4 bg-[var(--vie-gold)] text-black">
                        {project.year}
                      </Badge>
                    </div>
                    <CardContent className="pt-6">
                      <div className="mb-2">
                        <Badge variant="outline" className="mb-2">
                          {categories.find(c => c.id === project.category)?.label}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                      <p className="text-sm text-muted-foreground mb-1">{project.location}</p>
                      <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                      <div className="space-y-2">
                        {project.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-sm">
                            <Check className="h-4 w-4 text-[var(--vie-gold)] flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-muted-foreground">No projects found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-[var(--vie-gold)]/10 to-[var(--vie-dusty-teal)]/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Track Record
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Numbers that speak to our commitment to quality and customer satisfaction.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { label: "Projects Completed", value: "2,500+" },
              { label: "Happy Clients", value: "1,800+" },
              { label: "Energy Saved (kWh)", value: "500K+" },
              { label: "Satisfaction Rate", value: "99%" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-4xl font-bold text-[var(--vie-gold)] mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-muted-foreground mb-8">
              Let us bring the same level of quality and professionalism to your electrical project.
              Contact us today for a free consultation and quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-[var(--vie-gold)] text-black font-semibold rounded-lg hover:bg-[var(--vie-gold)]/90 transition-colors"
                >
                  Get a Free Quote
                </motion.button>
              </a>
              <a href="/services">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-[var(--vie-gold)] text-[var(--vie-gold)] font-semibold rounded-lg hover:bg-[var(--vie-gold)]/10 transition-colors"
                >
                  View Our Services
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
