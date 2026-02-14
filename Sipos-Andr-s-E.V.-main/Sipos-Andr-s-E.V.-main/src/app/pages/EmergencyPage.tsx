import { motion } from "motion/react";
import { Siren, Phone, AlertCircle, Clock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

export function EmergencyPage() {
  return (
    <div>
      <section className="relative min-h-[600px] flex items-center overflow-hidden bg-gradient-to-br from-destructive/90 to-[var(--vie-charcoal)]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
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
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <Siren className="h-16 w-16 text-white animate-emergency-pulse" />
              </motion.div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-6xl font-bold text-white mb-6"
            >
              0-24 Sürgősségi Villanyszerelés
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto"
            >
              Azonnali reagálás sürgős javításokra, vizsgálatokra és viharkárokra
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-lg p-8 text-white mb-8"
            >
              <AlertCircle className="h-12 w-12 text-white mx-auto mb-4 animate-emergency-pulse" />
              <h2 className="text-2xl font-bold mb-4">Azonnali Segítségre Van Szüksége?</h2>
              <p className="text-gray-100 mb-6 text-lg">
                Sürgősségi villanyszerelőink 0-24 rendelkezésre állnak áramkimaradások, elektromos hibák,
                veszélyhelyzetek és viharkárok esetén Budapesten és Pest megyében.
              </p>

              <Button
                asChild
                size="lg"
                className="bg-white hover:bg-gray-100 text-destructive text-lg h-14 min-w-[250px] animate-pulse-glow"
              >
                <a href="tel:+36-30-123-4567" className="flex items-center gap-2">
                  <Phone className="h-6 w-6" />
                  Hívjon Most: +36 30 123 4567
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white"
            >
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6">
                <Clock className="h-8 w-8 mb-3 mx-auto" />
                <h3 className="font-bold mb-2">Gyors Reagálás</h3>
                <p className="text-sm text-gray-200">Átlagos kiérkezés 60 percen belül</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6">
                <Siren className="h-8 w-8 mb-3 mx-auto" />
                <h3 className="font-bold mb-2">0-24 Elérhetőség</h3>
                <p className="text-sm text-gray-200">Éjjel-nappal, hétvégén és ünnepnapokon</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6">
                <AlertCircle className="h-8 w-8 mb-3 mx-auto" />
                <h3 className="font-bold mb-2">A Biztonság Az Első</h3>
                <p className="text-sm text-gray-200">Szakképzett szakemberek sürgős javításokhoz</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-8"
            >
              <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-[var(--vie-charcoal)]">
                <Link to="/">Vissza a Főoldalra</Link>
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-2 bg-white animate-emergency-pulse" />
      </section>
    </div>
  );
}
