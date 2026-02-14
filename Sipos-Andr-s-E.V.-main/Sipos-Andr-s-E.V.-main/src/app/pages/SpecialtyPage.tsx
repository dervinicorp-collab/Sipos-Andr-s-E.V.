import { motion } from "motion/react";
import { Zap, Wrench } from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

export function SpecialtyPage() {
  return (
    <div>
      <section className="relative min-h-[600px] flex items-center overflow-hidden bg-gradient-to-br from-[var(--vie-charcoal)] via-[var(--vie-slate)] to-[var(--vie-charcoal)]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23BFAB39' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center gap-3 mb-6 relative"
            >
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
                className="relative"
              >
                <Zap className="h-16 w-16 text-[var(--vie-gold)]" fill="currentColor" />
                <div className="absolute inset-0 animate-energy-border rounded-full opacity-50" />
              </motion.div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-6xl font-bold text-white mb-6"
            >
              Speciális Villanyszerelési Szolgáltatások
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto"
            >
              EV töltés, napelem integráció, speciális vezetékezés és állami támogatások
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="bg-card/10 backdrop-blur-sm border-2 border-[var(--vie-gold)]/30 rounded-lg p-8 text-white relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 animate-energy-border" />
              </div>
              <div className="relative z-10">
                <Wrench className="h-12 w-12 text-[var(--vie-gold)] mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4">Hamarosan</h2>
                <p className="text-gray-300 mb-6">
                  Jelenleg fejlesztjük ezt az oldalt részletes információkkal speciális szolgáltatásainkról,
                  beleértve az EV töltő telepítést, napelem integrációt, és az állami támogatások igénybevételét.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild className="bg-[var(--vie-gold)] hover:bg-[var(--vie-gold)]/90 text-[var(--vie-charcoal)]">
                    <a href="tel:+36-30-123-4567">Hívjon Speciális Ügyben</a>
                  </Button>
                  <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-[var(--vie-charcoal)]">
                    <Link to="/">Vissza a Főoldalra</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 animate-energy-flow" />
      </section>
    </div>
  );
}
