import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import SearchModal from "@/components/SearchModal";
import Footer from "@/components/Footer";
import { IceCream, Users, Award, Heart } from "lucide-react";

const About = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const stats = [
    { icon: IceCream, value: "50+", label: "Flavors" },
    { icon: Users, value: "100K+", label: "Happy Customers" },
    { icon: Award, value: "15+", label: "Awards" },
    { icon: Heart, value: "10+", label: "Years of Love" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar onSearchOpen={() => setIsSearchOpen(true)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <main className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Our <span className="text-gradient">Story</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Crafting happiness, one scoop at a time since 2014
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-3xl p-8 md:p-12 mb-12"
          >
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Frosty Delights was born from a simple dream – to create the most 
                delicious, authentic ice cream that brings joy to every customer. 
                What started as a small family parlor in Mumbai has grown into a 
                beloved brand known for our commitment to quality and innovation.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We source the finest ingredients from around the world – from 
                authentic Japanese matcha to Belgian chocolate, Sicilian pistachios 
                to Alphonso mangoes. Every flavor is carefully crafted by our master 
                ice cream makers who bring decades of experience and passion to 
                every batch.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our promise is simple: to deliver moments of pure happiness through 
                every scoop. Whether you're enjoying a classic vanilla cone or 
                exploring our premium matcha sundae, we guarantee an experience 
                that delights all your senses.
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map(({ icon: Icon, value, label }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <p className="font-display text-3xl font-bold text-primary mb-1">
                  {value}
                </p>
                <p className="text-sm text-muted-foreground">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
