import { motion } from "motion/react";
import { Home, Building2, Zap, Siren, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Link } from "react-router";

const services = [
  {
    id: 1,
    title: "Lakossági",
    icon: Home,
    description: "Biztonságos vezetékezés, felújítás és otthonautomatizálás Budapesten és környékén",
    features: [
      "Új építésű vezetékezés",
      "Panel felújítás",
      "Okosotthon integráció",
      "Energiahatékonyság",
    ],
    searchVolume: "110 vol",
    link: "/residential",
    color: "text-[var(--vie-gold)]",
    shadowColor: "shadow-[0_8px_30px_rgba(149,180,191,0.3)]",
    hoverEffect: "hover:shadow-[0_12px_40px_rgba(149,180,191,0.5)]",
  },
  {
    id: 2,
    title: "Kereskedelmi",
    icon: Building2,
    description: "Nagy teljesítményű panelek, HVAC vezetékezés és karbantartás vállalkozásoknak",
    features: [
      "3 fázisú rendszerek",
      "HVAC elektromos",
      "Szabványossági megfelelés",
      "Megelőző karbantartás",
    ],
    searchVolume: "260 vol",
    link: "/commercial",
    color: "text-[var(--vie-gold)]",
    shadowColor: "shadow-[0_8px_30px_rgba(157,165,151,0.3)]",
    hoverEffect: "hover:shadow-[0_12px_40px_rgba(157,165,151,0.5)]",
  },
  {
    id: 3,
    title: "Speciális",
    icon: Zap,
    description: "EV töltő, napelem, speciális vezetékezés és állami támogatások",
    features: [
      "EV töltőállomások",
      "Napelem integráció",
      "Speciális vezetékezés",
      "Állami támogatások",
    ],
    searchVolume: "140 vol",
    link: "/specialty",
    color: "text-[var(--vie-gold)]",
    shadowColor: "shadow-[0_8px_30px_rgba(191,171,57,0.3)]",
    hoverEffect: "hover:shadow-[0_12px_40px_rgba(191,171,57,0.5)] hover:border-[var(--vie-gold)]",
    special: true,
  },
  {
    id: 4,
    title: "Sürgősségi",
    icon: Siren,
    description: "0-24 javítások, vizsgálatok és viharkárok helyreállítása",
    features: [
      "0-24 Sürgősségi szolgálat",
      "Viharkárok helyreállítása",
      "Biztonsági vizsgálatok",
      "Áramellátás helyreállítása",
    ],
    searchVolume: "70 vol",
    link: "/emergency",
    color: "text-destructive",
    shadowColor: "shadow-[0_8px_30px_rgba(220,38,38,0.3)]",
    hoverEffect: "hover:shadow-[0_12px_40px_rgba(220,38,38,0.5)]",
    emergency: true,
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-background" id="services">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Villanyszerelési Szolgáltatásaink
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-muted-foreground"
          >
            Megbízható Lakossági, Kereskedelmi, Speciális és Sürgősségi Szolgáltatások Budapesten és Pest megyében
          </motion.p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Link to={service.link} className="block h-full">
                  <Card
                    className={`h-full border-2 rounded-lg transition-all duration-300 ${service.shadowColor} ${service.hoverEffect} hover:scale-105 group relative overflow-hidden`}
                  >
                    {/* Energy Border Effect for Specialty */}
                    {service.special && (
                      <div className="absolute inset-0 rounded-lg p-[2px] opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute inset-0 rounded-lg animate-energy-border" />
                      </div>
                    )}

                    {/* Emergency Pulse Effect */}
                    {service.emergency && (
                      <div className="absolute inset-0 rounded-lg group-hover:animate-emergency-pulse" />
                    )}

                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <motion.div
                          whileHover={{
                            rotateY: service.id === 1 ? 15 : 0,
                            rotateX: service.id === 1 ? 15 : 0,
                            scale: 1.1,
                          }}
                          transition={{ type: "spring", stiffness: 300 }}
                          className={`p-3 rounded-lg bg-gradient-to-br ${service.emergency
                              ? "from-destructive/10 to-destructive/5"
                              : "from-[var(--vie-gold)]/10 to-[var(--vie-dusty-teal)]/5"
                            }`}
                        >
                          <Icon className={`h-8 w-8 ${service.color}`} />
                        </motion.div>
                        <Badge variant="secondary" className="text-xs">
                          {service.searchVolume}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                      <CardDescription className="text-sm">{service.description}</CardDescription>
                    </CardHeader>

                    <CardContent>
                      <ul className="space-y-2 mb-4">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <div className={`mt-1 h-1.5 w-1.5 rounded-full ${service.emergency ? "bg-destructive" : "bg-[var(--vie-gold)]"
                              } flex-shrink-0`} />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className={`flex items-center gap-2 text-sm font-medium ${service.emergency ? "text-destructive" : "text-[var(--vie-gold)]"
                        } group-hover:gap-3 transition-all`}>
                        Tudjon meg többet
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
