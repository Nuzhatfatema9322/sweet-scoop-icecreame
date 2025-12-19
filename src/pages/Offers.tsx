import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import SearchModal from "@/components/SearchModal";
import Footer from "@/components/Footer";
import { offers } from "@/data/products";
import { Copy, Check, Sparkles, Gift, Percent, Zap } from "lucide-react";
import { toast } from "sonner";

const Offers = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(`Code ${code} copied!`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const allOffers = [
    ...offers,
    {
      id: "4",
      title: "Weekend Special",
      description: "20% off on all sundaes every weekend",
      code: "WEEKEND20",
      color: "from-primary to-matcha-dark",
      icon: Sparkles,
    },
    {
      id: "5",
      title: "Student Discount",
      description: "15% off with valid student ID",
      code: "STUDENT15",
      color: "from-cream-dark to-gold",
      icon: Gift,
    },
    {
      id: "6",
      title: "Flash Sale",
      description: "Flat ₹100 off on orders above ₹300",
      code: "FLASH100",
      color: "from-matcha-light to-primary",
      icon: Zap,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar onSearchOpen={() => setIsSearchOpen(true)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <main className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-6">
              <Percent className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium">Exclusive Deals</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              Special <span className="text-gradient">Offers</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don't miss out on these amazing deals! Use the codes at checkout
              to save on your favorite ice creams.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allOffers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br ${offer.color}`}
              >
                {/* Decorative elements */}
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10" />
                <div className="absolute -right-5 -bottom-5 w-24 h-24 rounded-full bg-white/10" />
                <div className="absolute left-4 top-4">
                  {"icon" in offer && offer.icon ? (
                    <offer.icon className="w-8 h-8 text-white/50" />
                  ) : (
                    <Percent className="w-8 h-8 text-white/50" />
                  )}
                </div>

                <div className="relative z-10 pt-8">
                  <h3 className="font-display text-2xl md:text-3xl font-bold mb-2 text-primary-foreground">
                    {offer.title}
                  </h3>
                  <p className="text-primary-foreground/80 mb-6">
                    {offer.description}
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => copyCode(offer.code)}
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-background/20 hover:bg-background/30 transition-colors backdrop-blur-sm"
                  >
                    <span className="font-mono font-bold text-lg">
                      {offer.code}
                    </span>
                    {copiedCode === offer.code ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Terms */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center"
          >
            <p className="text-sm text-muted-foreground">
              * Terms and conditions apply. Offers valid for a limited time only.
              Cannot be combined with other offers.
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Offers;
