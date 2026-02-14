import { useState } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";

const beforeAfterProjects = [
  {
    id: 1,
    title: "Elektromos Panel Felújítás",
    before: "https://images.unsplash.com/photo-1467733238130-bb6846885316?w=800&q=80",
    after: "https://images.unsplash.com/photo-1714322148068-923f9f9bfc1a?w=800&q=80",
    description: "Felújítás régi rendszerről új, modern biztosíték panelre",
  },
  {
    id: 2,
    title: "Okosotthon Integráció",
    before: "https://images.unsplash.com/photo-1763300923263-d99f6e9790a7?w=800&q=80",
    after: "https://images.unsplash.com/photo-1679356505858-bf4129177392?w=800&q=80",
    description: "Okos kapcsolók, konnektorok és automatizált világítás telepítése",
  },
];

export function BeforeAfterSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const currentProject = beforeAfterProjects[currentIndex];

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % beforeAfterProjects.length);
    setSliderPosition(50);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + beforeAfterProjects.length) % beforeAfterProjects.length);
    setSliderPosition(50);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-card border-2 rounded-lg p-4 shadow-lg"
      >
        {/* Project Title */}
        <div className="text-center mb-4">
          <h3 className="text-2xl font-bold mb-2">{currentProject.title}</h3>
          <p className="text-sm text-muted-foreground">{currentProject.description}</p>
        </div>

        {/* Before/After Slider */}
        <div
          className="relative aspect-video rounded-lg overflow-hidden cursor-ew-resize select-none"
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchEnd={handleMouseUp}
          onTouchMove={handleTouchMove}
        >
          {/* After Image (Background) */}
          <div className="absolute inset-0">
            <ImageWithFallback
              src={currentProject.after}
              alt="After electrical work"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 px-3 py-1 bg-green-600 text-white text-sm font-medium rounded-full">
              Utána
            </div>
          </div>

          {/* Before Image (Overlay with clip) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <ImageWithFallback
              src={currentProject.before}
              alt="Before electrical work"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 px-3 py-1 bg-[var(--vie-slate)] text-white text-sm font-medium rounded-full">
              Előtte
            </div>
          </div>

          {/* Slider Handle */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-[var(--vie-gold)] cursor-ew-resize"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[var(--vie-gold)] rounded-full shadow-lg flex items-center justify-center">
              <div className="flex gap-1">
                <ChevronLeft className="h-4 w-4 text-[var(--vie-charcoal)]" />
                <ChevronRight className="h-4 w-4 text-[var(--vie-charcoal)]" />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        {beforeAfterProjects.length > 1 && (
          <div className="flex items-center justify-between mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={prevProject}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex gap-2">
              {beforeAfterProjects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setSliderPosition(50);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                      ? "bg-[var(--vie-gold)] w-6"
                      : "bg-muted-foreground/30"
                    }`}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextProject}
              className="gap-2"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
