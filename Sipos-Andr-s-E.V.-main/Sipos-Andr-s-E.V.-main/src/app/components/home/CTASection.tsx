import { motion } from "motion/react";
import { Phone, ArrowRight, Siren } from "lucide-react";
import { Button } from "../ui/button";

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[var(--vie-charcoal)] to-[var(--vie-slate)] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23BFAB39' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Készen áll projektje megvalósítására?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
          >
            Kérjen ingyenes árajánlatot még ma, vagy hívjon minket sürgősségi esetben.
            0-24 itt vagyunk, hogy segítsünk.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-[var(--vie-gold)] hover:bg-[var(--vie-gold)]/90 text-[var(--vie-charcoal)] min-w-[220px] text-lg h-14 animate-pulse-glow"
            >
              <a href="#contact">
                Kérjen Ingyenes Árajánlatot
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[var(--vie-charcoal)] min-w-[220px] text-lg h-14"
            >
              <a href="tel:+36-30-123-4567">
                <Siren className="mr-2 h-5 w-5" />
                Sürgősségi Hívás
              </a>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-8 text-sm text-gray-300"
          >
            <span className="text-[var(--vie-gold)] font-medium">Szolgáltatási terület:</span> Budapest • Pest megye
          </motion.p>
        </div>
      </div>

      {/* Bottom Energy Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 animate-energy-flow" />
    </section>
  );
}
