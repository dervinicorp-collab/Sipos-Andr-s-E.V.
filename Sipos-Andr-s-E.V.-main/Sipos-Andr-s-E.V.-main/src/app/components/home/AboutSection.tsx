import { motion } from "motion/react";
import { Award, Users, Clock, MapPin } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const stats = [
  {
    icon: Users,
    value: "500+",
    label: "Elégedett Ügyfél",
  },
  {
    icon: Award,
    value: "15+",
    label: "Év Tapasztalat",
  },
  {
    icon: Clock,
    value: "0-24",
    label: "Elérhetőség",
  },
  {
    icon: MapPin,
    value: "4",
    label: "Szolgáltatási Terület",
  },
];

export function AboutSection() {
  return (
    <section className="py-20 bg-muted/30" id="about">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1768321913857-431dc5fe553a?w=800&q=80"
                alt="Professional electrical contractor Vancouver Island"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--vie-charcoal)]/60 to-transparent" />
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-lg shadow-xl border-2 border-[var(--vie-gold)]">
              <div className="text-center">
                <div className="text-4xl font-bold text-[var(--vie-gold)] mb-1">100%</div>
                <div className="text-sm text-muted-foreground">Elégedettségi Ráta</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Rólam - Sipos András E.V.
            </h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-muted-foreground mb-4">
                Több mint 15 éves tapasztalattal Budapesten és Pest megyében, Sipos András E.V.
                a villanyszerelés megbízható neve. Szakterületünk a lakossági, kereskedelmi és
                speciális villanyszerelési munkák, szakértelmet és elhivatottságot nyújtva minden projektben.
              </p>
              <p className="text-muted-foreground mb-6">
                Minősített villanyszerelő csapatunk elkötelezett a biztonságos, megbízható és
                szabványoknak megfelelő megoldások iránt. Az egyszerű javításoktól a komplex
                telepítésekig minden munkát professzionalizmussal és gondossággal végzünk.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="bg-card p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow"
                  >
                    <Icon className="h-8 w-8 text-[var(--vie-gold)] mb-2" />
                    <div className="text-2xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
