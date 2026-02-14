import { useState } from "react";
import { motion } from "motion/react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { toast } from "sonner";

const serviceOptions = [
  "Új Építésű Vezetékezés",
  "Panel Felújítás",
  "Okosotthon Integráció",
  "Tartalék Áramellátás",
  "Világítás Tervezés",
  "Biztonsági Vizsgálat",
  "Egyéb",
];

export function ResidentialInquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("Érdeklődés elküldve!", {
      description: "Csapatunk 24 órán belül felveszi Önnel a kapcsolatot.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
    setSelectedServices([]);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--vie-gold)]/10 border border-[var(--vie-gold)]/20 rounded-full mb-4"
            >
              <Sparkles className="h-4 w-4 text-[var(--vie-gold)]" />
              <span className="text-sm font-medium">AI-Támogatott Lakossági Érdeklődés</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Kezdje El Lakossági Projektjét
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg text-muted-foreground"
            >
              Mondja el lakossági elektromos igényeit, és kérjen személyre szabott árajánlatot
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-card border-2 rounded-lg p-8 shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="res-name">Teljes Név *</Label>
                  <Input
                    id="res-name"
                    name="name"
                    placeholder="Kovács János"
                    required
                    className="border-2"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="res-phone">Telefonszám *</Label>
                  <Input
                    id="res-phone"
                    name="phone"
                    type="tel"
                    placeholder="+36 30 123 4567"
                    required
                    className="border-2"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="res-email">Email Cím *</Label>
                <Input
                  id="res-email"
                  name="email"
                  type="email"
                  placeholder="janos@pelda.hu"
                  required
                  className="border-2"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="res-address">Ingatlan Címe *</Label>
                <Input
                  id="res-address"
                  name="address"
                  placeholder="1234 Budapest, Példa utca 1."
                  required
                  className="border-2"
                />
              </div>

              <div className="space-y-3">
                <Label>Szükséges Szolgáltatások *</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {serviceOptions.map((service) => (
                    <div key={service} className="flex items-center space-x-2">
                      <Checkbox
                        id={`service-${service}`}
                        checked={selectedServices.includes(service)}
                        onCheckedChange={() => toggleService(service)}
                      />
                      <label
                        htmlFor={`service-${service}`}
                        className="text-sm font-normal cursor-pointer"
                      >
                        {service}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="res-timeline">Projekt Ütemezése</Label>
                  <Select name="timeline">
                    <SelectTrigger className="border-2">
                      <SelectValue placeholder="Válasszon ütemezést" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="urgent">Sürgős (1 héten belül)</SelectItem>
                      <SelectItem value="soon">Hamarosan (1-4 hét)</SelectItem>
                      <SelectItem value="planning">Tervezés (1-3 hónap)</SelectItem>
                      <SelectItem value="future">Jövőbeli (3+ hónap)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="res-budget">Költségkeret</Label>
                  <Select name="budget">
                    <SelectTrigger className="border-2">
                      <SelectValue placeholder="Válasszon keretet" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-1k">100.000 Ft alatt</SelectItem>
                      <SelectItem value="1k-5k">100.000 - 500.000 Ft</SelectItem>
                      <SelectItem value="5k-10k">500.000 - 1.000.000 Ft</SelectItem>
                      <SelectItem value="over-10k">1.000.000 Ft felett</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="res-details">Projekt Részletei *</Label>
                <Textarea
                  id="res-details"
                  name="details"
                  placeholder="Kérjük, írja le az elektromos munkát, beleértve minden speciális igényt..."
                  rows={5}
                  required
                  className="border-2 resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting || selectedServices.length === 0}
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
                    Érdeklődés Küldése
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
