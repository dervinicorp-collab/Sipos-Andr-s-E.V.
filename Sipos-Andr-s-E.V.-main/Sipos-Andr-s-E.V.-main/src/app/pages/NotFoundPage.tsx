import { motion } from "motion/react";
import { Zap, Home } from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="min-h-[600px] flex items-center justify-center bg-gradient-to-br from-muted to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-block"
            >
              <Zap className="h-24 w-24 text-[var(--vie-gold)] mx-auto" fill="currentColor" />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-8xl font-bold mb-4 text-[var(--vie-gold)]"
          >
            404
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl font-bold mb-4"
          >
            Hiba az Áramkörben
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg text-muted-foreground mb-8"
          >
            Úgy tűnik, ez az oldal lecsatlakozott. Segítünk visszatalálni.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Button
              asChild
              size="lg"
              className="bg-[var(--vie-gold)] hover:bg-[var(--vie-gold)]/90 text-[var(--vie-charcoal)]"
            >
              <Link to="/" className="flex items-center gap-2">
                <Home className="h-5 w-5" />
                Vissza a Főoldalra
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
