import { motion } from "motion/react";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ProjectsGallery } from "../components/home/ProjectsGallery";

export function ReferenciaPage() {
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
                            Referencia Munkáink
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Kiemelt{" "}
                            <span className="text-[var(--vie-gold)]">Projektek</span>
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Tekintse meg legutóbbi munkáinkat. Minőségi kivitelezés Budapesten és Pest megyében.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Reusing Home Page Projects Gallery content */}
            <ProjectsGallery />

        </div>
    );
}
