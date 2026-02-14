import { useState } from "react";
import { motion } from "motion/react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { toast } from "sonner";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("Árajánlatkérés elküldve!", {
      description: "24 órán belül felvesszük Önnel a kapcsolatot.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section className="py-20 bg-background" id="contact">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--vie-gold)]/10 border border-[var(--vie-gold)]/20 rounded-full mb-4"
            >
              <Sparkles className="h-4 w-4 text-[var(--vie-gold)]" />
              <span className="text-sm font-medium">AI-Támogatott Árajánlatkérés</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Kérjen Ingyenes Árajánlatot
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg text-muted-foreground"
            >
              Töltse ki az űrlapot, és 24 órán belül részletes árajánlatot küldünk
            </motion.p>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-card border rounded-lg p-8 shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Teljes Név *</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Kovács János"
                    required
                    className="border-2"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefonszám *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+36 30 123 4567"
                    required
                    className="border-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Cím *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="janos@pelda.hu"
                    required
                    className="border-2"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service">Szolgáltatás Típusa *</Label>
                  <Select name="service" required>
                    <SelectTrigger className="border-2">
                      <SelectValue placeholder="Válasszon szolgáltatást" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="residential">Lakossági</SelectItem>
                      <SelectItem value="commercial">Kereskedelmi</SelectItem>
                      <SelectItem value="specialty">Speciális</SelectItem>
                      <SelectItem value="emergency">Sürgősségi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Helyszín *</Label>
                <Select name="location" required>
                  <SelectTrigger className="border-2">
                    <SelectValue placeholder="Válasszon területet" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nanaimo">Budapest</SelectItem>
                    <SelectItem value="parksville">Pest megye</SelectItem>
                    <SelectItem value="other">Egyéb terület</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Projekt Részletei *</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Kérjük, írja le az elektromos munkát..."
                  rows={5}
                  required
                  className="border-2 resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-[var(--vie-gold)] hover:bg-[var(--vie-gold)]/90 text-[var(--vie-charcoal)] h-12"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="h-4 w-4 border-2 border-[var(--vie-charcoal)] border-t-transparent rounded-full animate-spin" />
                    Küldés...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="h-5 w-5" />
                    Árajánlatkérés Küldése
                  </span>
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Az űrlap elküldésével elfogadja az Adatvédelmi Irányelveinket. 24 órán belül válaszolunk.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
