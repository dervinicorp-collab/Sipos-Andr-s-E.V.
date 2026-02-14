import { motion } from "motion/react";
import { Home, Zap, Lightbulb, Shield, Cpu, Battery } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

const services = [
  {
    icon: Home,
    title: "Új Építésű Vezetékezés",
    description: "Teljes elektromos rendszerek új otthonok számára, szabványok és igények szerint.",
    features: [
      "Teljes otthoni elektromos tervezés",
      "Szabványos kivitelezés",
      "Modern panel rendszerek",
      "Jövőbiztos tervezés",
    ],
  },
  {
    icon: Zap,
    title: "Panel Felújítás",
    description: "Bővítse elektromos paneljét a modern energiaigények biztonságos kielégítésére.",
    features: [
      "32A-ra vagy nagyobbra bővítés",
      "Áramkör bővítés",
      "Biztonsági fejlesztések",
      "Megnövelt kapacitás",
    ],
  },
  {
    icon: Cpu,
    title: "Okosotthon Integráció",
    description: "Alakítsa át otthonát intelligens elektromos automatizálási rendszerekkel.",
    features: [
      "Okos világításvezérlés",
      "Automatizált rendszerek",
      "Hangvezérlés integráció",
      "Energiafelügyelet",
    ],
  },
  {
    icon: Battery,
    title: "Tartalék Áramellátás",
    description: "Soha ne maradjon áram nélkül professzionális generátor és akkumulátor telepítéssel.",
    features: [
      "Generátor telepítés",
      "Akkumulátoros rendszerek",
      "Automatikus átkapcsolók",
      "Egész ház lefedettség",
    ],
  },
  {
    icon: Lightbulb,
    title: "Világítás Tervezés & Kivitelezés",
    description: "Egyedi világítási megoldások, amelyek javítják otthona hangulatát és hatékonyságát.",
    features: [
      "Beltéri/kültéri világítás",
      "LED átalakítások",
      "Fényerőszabályzó rendszerek",
      "Kerti világítás",
    ],
  },
  {
    icon: Shield,
    title: "Biztonsági Vizsgálatok",
    description: "Átfogó elektromos biztonsági vizsgálatok a nyugalom érdekében.",
    features: [
      "Teljes rendszer vizsgálat",
      "Szabványossági ellenőrzés",
      "Biztonsági javaslatok",
      "Részletes jelentés",
    ],
  },
];

export function ServiceSubsections() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Teljeskörű Lakossági Szolgáltatások
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-muted-foreground"
          >
            Az új építéstől a felújításig minden lakossági elektromos igényt kielégítünk
          </motion.p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full border-2 rounded-lg hover:border-[var(--vie-gold)] hover:shadow-lg transition-all duration-300 group">
                  <CardHeader>
                    <div
                      className="p-3 rounded-lg bg-gradient-to-br from-[var(--vie-gold)]/10 to-[var(--vie-dusty-teal)]/5 w-fit mb-3 group-hover:scale-110 transition-transform"
                    >
                      <Icon className="h-7 w-7 text-[var(--vie-gold)]" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <div className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--vie-gold)] flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
