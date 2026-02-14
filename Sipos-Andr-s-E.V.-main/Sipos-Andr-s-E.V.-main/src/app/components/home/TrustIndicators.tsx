import { motion } from "motion/react";
import { Shield, Star, Zap, AlertCircle, MapPin } from "lucide-react";

const indicators = [
  {
    icon: Shield,
    title: "Engedéllyel & Biztosítással",
    description: "Teljeskörűen minősített villanyszerelők",
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-900/20",
  },
  {
    icon: Star,
    title: "5 Csillagos Értékelés",
    description: "Ügyfelek által legjobbra értékelt",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100 dark:bg-yellow-900/20",
  },
  {
    icon: Zap,
    title: "Szabványoknak Megfelelő",
    description: "Minden munka megfelel az előírásoknak",
    color: "text-[var(--vie-gold)]",
    bgColor: "bg-[var(--vie-gold)]/10",
  },
  {
    icon: AlertCircle,
    title: "0-24 Sürgősségi",
    description: "Mindig elérhető",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
];

export function TrustIndicators() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Trust Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {indicators.map((indicator, index) => {
            const Icon = indicator.icon;
            return (
              <motion.div
                key={indicator.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center p-6 rounded-lg bg-card border shadow-sm hover:shadow-md transition-shadow group"
              >
                <div
                  className={`${indicator.bgColor} p-4 rounded-full mb-4 group-hover:scale-110 transition-transform relative`}
                >
                  <Icon className={`h-8 w-8 ${indicator.color}`} />
                  <div className="absolute inset-0 rounded-full animate-shimmer opacity-0 group-hover:opacity-100" />
                </div>
                <h3 className="font-bold mb-1">{indicator.title}</h3>
                <p className="text-sm text-muted-foreground">{indicator.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Geographic Personalization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--vie-dusty-teal)]/10 border border-[var(--vie-dusty-teal)]/20 rounded-full">
            <MapPin className="h-5 w-5 text-[var(--vie-dusty-teal)]" />
            <span className="text-sm">
              <span className="font-medium">Budapesten vagy Pest megyében?</span> Tekintse meg személyre szabott szolgáltatásainkat az Ön területén
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
