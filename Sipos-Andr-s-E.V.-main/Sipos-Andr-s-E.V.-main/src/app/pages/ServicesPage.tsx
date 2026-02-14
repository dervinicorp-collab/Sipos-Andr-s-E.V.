import { Link } from "react-router";
import { motion } from "motion/react";
import { Home, Building2, Sparkles, AlertCircle, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

const services = [
  {
    id: "residential",
    icon: Home,
    title: "Lakossági Szolgáltatások",
    description: "Teljeskörű elektromos megoldások otthonához, a karbantartástól a nagy projektekig.",
    link: "/services/residential",
    features: [
      "Vezetékezés & Felújítás",
      "Panel Bővítés",
      "Okosotthon Integráció",
      "Energiahatékonysági Audit",
      "EV Töltő Telepítés",
      "Világítás Tervezés"
    ],
    color: "var(--vie-gold)"
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Kereskedelmi Szolgáltatások",
    description: "Professzionális elektromos szolgáltatások vállalkozások, irodák és kereskedelmi ingatlanok számára.",
    link: "/services/commercial",
    features: [
      "Kereskedelmi Vezetékezés",
      "Vészvilágítás",
      "Áramelosztás",
      "Tartalék Generátorok",
      "Biztonsági Rendszerek",
      "Energia Menedzsment"
    ],
    color: "var(--vie-dusty-teal)"
  },
  {
    id: "specialty",
    icon: Sparkles,
    title: "Speciális Szolgáltatások",
    description: "Haladó elektromos megoldások, beleértve napelemeket, automatizálást és egyedi telepítéseket.",
    link: "/services/specialty",
    features: [
      "Napelem Telepítés",
      "Otthon Automatizálás",
      "Kerti Világítás",
      "Medence & Spa Bekötés",
      "Generátor Telepítés",
      "Egyedi Megoldások"
    ],
    color: "var(--vie-muted-olive)"
  },
  {
    id: "emergency",
    icon: AlertCircle,
    title: "Sürgősségi Szolgáltatások",
    description: "0-24 sürgősségi villanyszerelés sürgős javításokhoz és biztonsági problémákhoz.",
    link: "/services/emergency",
    features: [
      "0-24 Elérhetőség",
      "Gyors Reagálás",
      "Áramkimaradás Kezelés",
      "Elektromos Veszélyek",
      "Sürgősségi Javítások",
      "Biztonsági Vizsgálatok"
    ],
    color: "hsl(var(--destructive))"
  }
];

export function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--vie-gold)]/10 via-background to-[var(--vie-dusty-teal)]/10" />
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[var(--vie-gold)]/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-4 bg-[var(--vie-gold)]/10 text-[var(--vie-gold)] border-[var(--vie-gold)]/20">
              Szolgáltatásaink
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Teljeskörű{" "}
              <span className="text-[var(--vie-gold)]">Elektromos Megoldások</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              A lakossági telepítésektől a kereskedelmi projektekig, sürgősségi javításoktól a speciális rendszerekig,
              szakértő villanyszerelési szolgáltatásokat nyújtunk Budapesten és Pest megyében.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="group h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[var(--vie-gold)]/50">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <motion.div
                          className="p-3 rounded-xl"
                          style={{ backgroundColor: `${service.color}20` }}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <Icon className="h-8 w-8" style={{ color: service.color }} />
                        </motion.div>
                        {service.id === "emergency" && (
                          <Badge variant="destructive">0-24 Elérhető</Badge>
                        )}
                      </div>
                      <CardTitle className="text-2xl">{service.title}</CardTitle>
                      <CardDescription className="text-base">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm">
                            <div className="h-1.5 w-1.5 rounded-full bg-[var(--vie-gold)]" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Link to={service.link}>
                        <Button className="w-full group/btn">
                          Tudjon meg többet
                          <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Miért Válassza Sipos András E.V.-t?
            </h2>
            <p className="text-muted-foreground">
              A minőség, biztonság és ügyfél elégedettség iránti elkötelezettségünk kiemel minket.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Engedélyezett & Biztosított",
                description: "Teljesen minősített villanyszerelők teljeskörű biztosítással"
              },
              {
                title: "Garantált Minőség",
                description: "Minden munkánkra garanciát és elégedettségi garanciát vállalunk"
              },
              {
                title: "Helyi Szakértők",
                description: "Budapest és Pest megye kiszolgálása helyismerettel és gyors reagálással"
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <CardHeader>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[var(--vie-gold)]/10 to-[var(--vie-dusty-teal)]/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Készen áll a kezdésre?
            </h2>
            <p className="text-muted-foreground mb-8">
              Lépjen kapcsolatba velünk még ma ingyenes konzultációért és árajánlatért elektromos projektjéhez.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[var(--vie-gold)] hover:bg-[var(--vie-gold)]/90 text-black">
                  Kérjen Ingyenes Árajánlatot
                </Button>
              </Link>
              <a href="tel:+36-30-123-4567">
                <Button size="lg" variant="outline">
                  Hívás: +36 30 123 4567
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
