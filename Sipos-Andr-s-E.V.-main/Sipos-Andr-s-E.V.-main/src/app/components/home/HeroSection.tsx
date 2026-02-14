import { motion } from "motion/react";
import { Zap, Phone, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router";

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden bg-gradient-to-br from-[var(--vie-charcoal)] via-[var(--vie-slate)] to-[var(--vie-charcoal)]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23BFAB39' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Kinetic Typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Zap className="h-12 w-12 text-[var(--vie-gold)]" fill="currentColor" />
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-bold text-white">
                Sipos András E.V.
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-xl md:text-2xl text-[var(--vie-gold)] font-medium mb-4"
            >
              Budapest és Pest megye megbízható villanyszerelője
            </motion.p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto"
          >
            Professzionális villanyszerelési szolgáltatások lakossági, kereskedelmi és speciális igényekhez.
            Engedéllyel rendelkező, biztosított és 0-24 elérhető sürgősségi esetekben.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-[var(--vie-gold)] hover:bg-[var(--vie-gold)]/90 text-[var(--vie-charcoal)] min-w-[200px] animate-pulse-glow"
            >
              <a href="#contact">
                Kérjen ingyenes árajánlatot még ma
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-destructive text-white bg-destructive/20 hover:bg-destructive hover:text-white min-w-[200px] animate-emergency-pulse"
            >
              <a href="tel:+36-30-123-4567">
                <Phone className="mr-2 h-5 w-5" />
                Sürgősségi szolgálat
              </a>
            </Button>
          </motion.div>

          {/* Service Areas */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-8 text-sm text-gray-300"
          >
            Szolgáltatási terület: <span className="text-[var(--vie-dusty-teal)] font-medium">Budapest • Pest megye</span>
          </motion.p>
        </div>
      </div>

      {/* Animated Electric Lines */}
      <div className="absolute bottom-0 left-0 right-0 h-1 animate-energy-flow" />
    </section>
  );
}
