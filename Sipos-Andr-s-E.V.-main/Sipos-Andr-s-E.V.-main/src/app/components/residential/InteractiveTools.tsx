import { useState } from "react";
import { motion } from "motion/react";
import { Calculator, Battery, Leaf, DollarSign, Zap, Home } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

export function InteractiveTools() {
  const [squareFeet, setSquareFeet] = useState("");
  const [currentLoad, setCurrentLoad] = useState("");
  const [monthlyBill, setMonthlyBill] = useState("");

  const calculateCost = () => {
    const sqft = parseInt(squareFeet) || 0;
    const baseRate = 8; // per sq ft
    return (sqft * baseRate).toLocaleString();
  };

  const calculateLoadCapacity = () => {
    const load = parseInt(currentLoad) || 0;
    const recommendedPanel = load < 100 ? "100A Panel" : load < 200 ? "200A Panel" : "400A Panel";
    const availableCapacity = load < 100 ? 100 - load : load < 200 ? 200 - load : 400 - load;
    return { panel: recommendedPanel, available: availableCapacity };
  };

  const calculateSavings = () => {
    const bill = parseInt(monthlyBill) || 0;
    const potentialSavings = Math.round(bill * 0.25); // 25% potential savings
    return potentialSavings;
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Interaktív Tervező Eszközök
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-muted-foreground"
          >
            Használja eszközeinket költségbecsléshez, terhelés számításhoz és megtakarítások felfedezéséhez
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Tabs defaultValue="cost" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="cost" className="flex items-center gap-2">
                <Calculator className="h-4 w-4" />
                <span className="hidden sm:inline">Költségbecslő</span>
                <span className="sm:hidden">Költség</span>
              </TabsTrigger>
              <TabsTrigger value="load" className="flex items-center gap-2">
                <Battery className="h-4 w-4" />
                <span className="hidden sm:inline">Terhelés Számító</span>
                <span className="sm:hidden">Terhelés</span>
              </TabsTrigger>
              <TabsTrigger value="savings" className="flex items-center gap-2">
                <Leaf className="h-4 w-4" />
                <span className="hidden sm:inline">Energia Megtakarítás</span>
                <span className="sm:hidden">Megtakarítás</span>
              </TabsTrigger>
            </TabsList>

            {/* Cost Estimator */}
            <TabsContent value="cost">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-6 w-6 text-[var(--vie-gold)]" />
                    Vezetékezés Költségbecslő
                  </CardTitle>
                  <CardDescription>
                    Kérjen becslést új építésű vezetékezés költségeire
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="squareFeet">Otthon Alapterülete (m²)</Label>
                    <Input
                      id="squareFeet"
                      type="number"
                      placeholder="pl., 150"
                      value={squareFeet}
                      onChange={(e) => setSquareFeet(e.target.value)}
                      className="border-2"
                    />
                  </div>

                  {squareFeet && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 bg-[var(--vie-gold)]/10 border-2 border-[var(--vie-gold)]/20 rounded-lg"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Becsült Költség</p>
                          <p className="text-3xl font-bold text-[var(--vie-gold)]">
                            {parseInt(squareFeet) ? (parseInt(squareFeet) * 35000).toLocaleString() : 0} Ft
                          </p>
                        </div>
                        <DollarSign className="h-12 w-12 text-[var(--vie-gold)]/30" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-3">
                        *A becslés alapvető vezetékezést tartalmaz. A végleges költség változhat.
                      </p>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Load Calculator */}
            <TabsContent value="load">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Battery className="h-6 w-6 text-[var(--vie-gold)]" />
                    Elektromos Terhelés Számító
                  </CardTitle>
                  <CardDescription>
                    Határozza meg a megfelelő panel méretet otthonához
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentLoad">Jelenlegi Áramerősség Terhelés (A)</Label>
                    <Input
                      id="currentLoad"
                      type="number"
                      placeholder="pl., 150"
                      value={currentLoad}
                      onChange={(e) => setCurrentLoad(e.target.value)}
                      className="border-2"
                    />
                  </div>

                  {currentLoad && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="p-6 bg-[var(--vie-dusty-teal)]/10 border-2 border-[var(--vie-dusty-teal)]/20 rounded-lg">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Ajánlott Panel</p>
                            <p className="text-2xl font-bold">{calculateLoadCapacity().panel}</p>
                          </div>
                          <Zap className="h-10 w-10 text-[var(--vie-dusty-teal)]" />
                        </div>
                        <div className="pt-4 border-t">
                          <p className="text-sm text-muted-foreground mb-1">Rendelkezésre Álló Kapacitás</p>
                          <p className="text-xl font-bold text-[var(--vie-dusty-teal)]">
                            {calculateLoadCapacity().available}A
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        *Konzultáljon villanyszerelőinkkel a részletes számításért és a szabványokért.
                      </p>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Energy Savings */}
            <TabsContent value="savings">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Leaf className="h-6 w-6 text-[var(--vie-gold)]" />
                    Energia Megtakarítás Számító
                  </CardTitle>
                  <CardDescription>
                    Lássa a potenciális megtakarításokat energiahatékony fejlesztésekkel
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="monthlyBill">Jelenlegi Havi Villanyszámla (Ft)</Label>
                    <Input
                      id="monthlyBill"
                      type="number"
                      placeholder="pl., 20000"
                      value={monthlyBill}
                      onChange={(e) => setMonthlyBill(e.target.value)}
                      className="border-2"
                    />
                  </div>

                  {monthlyBill && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 bg-green-100 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-lg"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Potenciális Havi Megtakarítás</p>
                          <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                            {calculateSavings().toLocaleString()} Ft
                          </p>
                          <p className="text-sm text-muted-foreground mt-2">
                            Éves Megtakarítás: {(calculateSavings() * 12).toLocaleString()} Ft
                          </p>
                        </div>
                        <Leaf className="h-12 w-12 text-green-600/30 dark:text-green-400/30" />
                      </div>
                      <div className="mt-4 pt-4 border-t border-green-200 dark:border-green-800">
                        <p className="text-sm font-medium mb-2">Ajánlott Fejlesztések:</p>
                        <ul className="text-xs space-y-1 text-muted-foreground">
                          <li>• LED világításra váltás</li>
                          <li>• Okos termosztát telepítés</li>
                          <li>• Energiahatékony készülék áramkörök</li>
                          <li>• Napelem integráció</li>
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
