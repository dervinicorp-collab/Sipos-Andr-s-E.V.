import { motion } from "motion/react";
import { Home, Zap } from "lucide-react";
import { InteractiveTools } from "../components/residential/InteractiveTools";
import { ServiceSubsections } from "../components/residential/ServiceSubsections";
import { BeforeAfterSlider } from "../components/residential/BeforeAfterSlider";
import { ResidentialInquiryForm } from "../components/residential/ResidentialInquiryForm";

export function ResidentialPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center overflow-hidden bg-gradient-to-br from-[var(--vie-charcoal)] via-[var(--vie-slate)] to-[var(--vie-charcoal)]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23BFAB39' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Home className="h-12 w-12 text-[var(--vie-gold)]" />
              </motion.div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-6xl font-bold text-white mb-4"
            >
              Lakossági Villanyszerelési Szolgáltatások
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-gray-200 max-w-2xl mx-auto"
            >
              Biztonságos vezetékezés, felújítás és otthonautomatizálás Budapesten és Pest megyében
            </motion.p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 animate-energy-flow" />
      </section>

      {/* Interactive Tools */}
      <InteractiveTools />

      {/* Service Subsections */}
      <ServiceSubsections />

      {/* Before/After Examples */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Lássa a Különbséget
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg text-muted-foreground"
            >
              Minőségi kivitelezés, amely átalakítja otthona elektromos rendszerét
            </motion.p>
          </div>

          <BeforeAfterSlider />
        </div>
      </section>

      {/* AI-Enhanced Inquiry Form */}
      <ResidentialInquiryForm />
    </div>
  );
}
