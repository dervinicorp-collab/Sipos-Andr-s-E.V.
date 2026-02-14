import { motion } from "motion/react";
import { Award, Users, Clock, Shield, CheckCircle2, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const stats = [
  { label: "Év Tapasztalat", value: "15+", icon: Clock },
  { label: "Befejezett Projekt", value: "2,500+", icon: CheckCircle2 },
  { label: "Szakképzett Villanyszerelő", value: "12", icon: Users },
  { label: "Szolgáltatási Terület", value: "50+", icon: Zap },
];

const values = [
  {
    icon: Award,
    title: "Kiválóság",
    description: "A legmagasabb színvonalat tartjuk minden projektben, biztosítva a minőségi munkát és tartós eredményeket."
  },
  {
    icon: Shield,
    title: "A Biztonság Az Első",
    description: "Az Ön biztonsága a prioritásunk. Minden előírást betartunk az Ön és ingatlana védelme érdekében."
  },
  {
    icon: Users,
    title: "Ügyfélközpontúság",
    description: "Odafigyelünk igényeire, és személyre szabott megoldásokat nyújtunk, amelyek felülmúlják elvárásait."
  },
  {
    icon: Zap,
    title: "Innováció",
    description: "Nyomon követjük a legújabb technológiákat és technikákat, hogy élvonalbeli megoldásokat nyújtsunk."
  }
];

const certifications = [
  "Regisztrált Villanyszerelő Vállalkozás",
  "Meev Vizsgás Szakemberek",
  "Munkavédelmi Előírásoknak Megfelel",
  "FAM Minősítés (Feszültség Alatti Munkavégzés)",
  "MSZ HD 60364 Szabványos",
  "Teljeskörű Felelősségbiztosítás"
];

export function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--vie-gold)]/10 via-background to-[var(--vie-dusty-teal)]/10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-4 bg-[var(--vie-gold)]/10 text-[var(--vie-gold)] border-[var(--vie-gold)]/20">
              Rólunk
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-[var(--vie-gold)]">Budapest és Pest megye</span>
              {" "}szolgálatában 2010 óta
            </h1>
            <p className="text-lg text-muted-foreground">
              Professzionális villanyszerelési szolgáltatások, amelyekben megbízhat, kiválósággal és integritással.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <Card className="h-full">
                    <CardContent className="pt-6">
                      <Icon className="h-8 w-8 mx-auto mb-3 text-[var(--vie-gold)]" />
                      <div className="text-3xl font-bold mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Történetünk</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Sipos András alapította 2010-ben, a Sipos András E.V. egy személyes vállalkozásból nőtte ki magát
                  szakképzett villanyszerelőkből álló csapattá, amely Budapestet és Pest megyét szolgálja ki. Több mint 15 éves
                  tapasztalattal, András a minőségi munkavégzés, őszinte szolgáltatás és ügyfél elégedettség alapelveire építette a céget.
                </p>
                <p>
                  Ami a villanyszerelés iránti szenvedélyként indult, teljeskörű elektromos kivitelező céggé fejlődött.
                  Több ezer projektet fejeztünk be az egyszerű javításoktól a komplex kereskedelmi telepítésekig,
                  mindig fenntartva a kiválóság iránti elkötelezettségünket.
                </p>
                <p>
                  Ma 12 fős szakképzett csapatunk lakossági, kereskedelmi és ipari ügyfeleket szolgál ki
                  Budapesten és Pest megyében. Büszkék vagyunk rá, hogy olyan helyi vállalkozás vagyunk,
                  amely a biztonságot, minőséget és az ügyfélkapcsolatokat mindennél előbbre helyezi.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1467733238130-bb6846885316?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2lhbiUyMHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcxMDIyMDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professzionális villanyszerelő munka közben"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Értékeink</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ezek az alapelvek vezérelnek minket mindenben, a legkisebb javítástól a legnagyobb telepítésig.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <motion.div
                        className="p-3 rounded-xl bg-[var(--vie-gold)]/10 w-fit mb-4"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Icon className="h-6 w-6 text-[var(--vie-gold)]" />
                      </motion.div>
                      <CardTitle className="text-xl">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ismerje Meg Csapatunkat</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Engedéllyel rendelkező villanyszerelőink több évtizedes tapasztalattal és a kiválóság iránti szenvedéllyel rendelkeznek.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759542877886-39d81e8f2eee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwZWxlY3RyaWNhbCUyMGVuZ2luZWVyc3xlbnwxfHx8fDE3NzEwNTk0Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Villanyszerelő csapatunk"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold mb-2">Szakértő Csapatunk</h3>
                <p className="text-sm text-muted-foreground">
                  12 szakképzett villanyszerelő speciális készségekkel és minősítésekkel
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1596496181848-3091d4878b24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlbGVjdHJpY2FsJTIwd29ya3Nob3B8ZW58MXx8fHwxNzcxMDU5NDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern villanyszerelő műhely"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold mb-2">Korszerű Felszerelés</h3>
                <p className="text-sm text-muted-foreground">
                  Modern eszközök és technológia a hatékony, minőségi munkához
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gradient-to-br from-[var(--vie-gold)]/10 to-[var(--vie-dusty-teal)]/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Engedélyezett & Minősített
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Rendelkezünk minden szükséges engedéllyel, minősítéssel és biztosítással, hogy
              nyugalmat és professzionális szolgáltatást nyújtsunk Önnek.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <CheckCircle2 className="h-6 w-6 mx-auto mb-2 text-[var(--vie-gold)]" />
                    <p className="font-medium">{cert}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Készen áll a közös munkára?
            </h2>
            <p className="text-muted-foreground mb-8">
              Tapasztalja meg a különbséget, amit a professzionális, megbízható szolgáltatás jelent.
              Kérjen ingyenes konzultációt még ma.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-[var(--vie-gold)] text-black font-semibold rounded-lg hover:bg-[var(--vie-gold)]/90 transition-colors"
                >
                  Kérjen Ingyenes Árajánlatot
                </motion.button>
              </a>
              <a href="tel:+36-30-123-4567">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-[var(--vie-gold)] text-[var(--vie-gold)] font-semibold rounded-lg hover:bg-[var(--vie-gold)]/10 transition-colors"
                >
                  Hívás: +36 30 123 4567
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
