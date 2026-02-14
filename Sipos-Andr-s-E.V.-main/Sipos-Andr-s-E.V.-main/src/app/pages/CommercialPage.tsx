import { motion } from "motion/react";
import { Building2, Wrench } from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

export function CommercialPage() {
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
              className="flex items-center justify-center gap-3 mb-6"
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Building2 className="h-16 w-16 text-[var(--vie-gold)]" />
              </motion.div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-6xl font-bold text-white mb-6"
            >
              Kereskedelmi Villanyszerelési Szolgáltatások
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto"
            >
              Nagy teljesítményű panelek, HVAC vezetékezés és karbantartás vállalkozásoknak Budapesten és Pest megyében
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="bg-card/10 backdrop-blur-sm border-2 border-[var(--vie-gold)]/30 rounded-lg p-8 text-white"
            >
              <Wrench className="h-12 w-12 text-[var(--vie-gold)] mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">Hamarosan</h2>
              <p className="text-gray-300 mb-6">
                Jelenleg fejlesztjük ezt az oldalt részletes információkkal kereskedelmi szolgáltatásainkról,
                beleértve a 3 fázisú rendszereket, HVAC elektronikát, szabványossági megfelelést és megelőző karbantartást.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild className="bg-[var(--vie-gold)] hover:bg-[var(--vie-gold)]/90 text-[var(--vie-charcoal)]">
                  <a href="tel:+36-30-123-4567">Hívjon Kereskedelmi Ügyben</a>
                </Button>
                <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-[var(--vie-charcoal)]">
                  <Link to="/">Vissza a Főoldalra</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 animate-energy-flow" />
      </section>
    </div>
  );
}
