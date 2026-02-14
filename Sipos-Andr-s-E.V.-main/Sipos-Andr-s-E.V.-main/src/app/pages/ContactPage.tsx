import { motion } from "motion/react";
import { ContactForm } from "../components/home/ContactForm";
import { Badge } from "../components/ui/badge";
import { Mail, MapPin, Phone } from "lucide-react";

export function ContactPage() {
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
                            Kapcsolat
                        </Badge>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Lépjen Velünk{" "}
                            <span className="text-[var(--vie-gold)]">Kapcsolatba</span>
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Kérdése van? Árajánlatot szeretne? Forduljon hozzánk bizalommal!
                            Szakértő csapatunk készen áll, hogy segítsen elektromos projektjeiben.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-12 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-card p-6 rounded-xl border shadow-sm text-center"
                        >
                            <div className="w-12 h-12 bg-[var(--vie-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Phone className="h-6 w-6 text-[var(--vie-gold)]" />
                            </div>
                            <h3 className="font-bold mb-2">Telefon</h3>
                            <p className="text-muted-foreground mb-2">Hívjon minket bizalommal</p>
                            <a href="tel:+36-30-123-4567" className="text-[var(--vie-gold)] font-medium hover:underline">
                                +36 30 123 4567
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-card p-6 rounded-xl border shadow-sm text-center"
                        >
                            <div className="w-12 h-12 bg-[var(--vie-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Mail className="h-6 w-6 text-[var(--vie-gold)]" />
                            </div>
                            <h3 className="font-bold mb-2">Email</h3>
                            <p className="text-muted-foreground mb-2">Írjon nekünk bármikor</p>
                            <a href="mailto:info@siposandras.hu" className="text-[var(--vie-gold)] font-medium hover:underline">
                                info@siposandras.hu
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-card p-6 rounded-xl border shadow-sm text-center"
                        >
                            <div className="w-12 h-12 bg-[var(--vie-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MapPin className="h-6 w-6 text-[var(--vie-gold)]" />
                            </div>
                            <h3 className="font-bold mb-2">Cím</h3>
                            <p className="text-muted-foreground mb-2">Szolgáltatási terület</p>
                            <span className="text-[var(--vie-gold)] font-medium">
                                Budapest és Pest megye
                            </span>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <ContactForm />
        </div>
    );
}
