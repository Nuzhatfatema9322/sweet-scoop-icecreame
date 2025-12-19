import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import heroIcecream from "@/assets/hero-icecream.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-20">
      {/* Rose Background for Hero Image */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose/40 via-rose-dark/30 to-cream/50" />
      
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${25 + i * 10}px`,
              height: `${25 + i * 10}px`,
              left: `${5 + i * 10}%`,
              top: `${10 + (i % 5) * 18}%`,
              background: i % 2 === 0 
                ? 'linear-gradient(135deg, hsla(340, 65%, 55%, 0.4), hsla(340, 65%, 55%, 0.15))' 
                : 'linear-gradient(135deg, hsla(35, 85%, 65%, 0.4), hsla(35, 85%, 65%, 0.15))',
            }}
            animate={{
              y: [0, -35, 0],
              opacity: [0.4, 0.7, 0.4],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Full Width Hero Image Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative w-full"
      >
        <div className="relative perspective-1000 w-full">
          <motion.div
            animate={{
              rotateY: [0, 3, 0, -3, 0],
              rotateX: [0, 2, 0, -2, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="preserve-3d w-full"
          >
            <div className="relative w-full">
              <img
                src={heroIcecream}
                alt="Premium Artisan Ice Cream"
                className="relative z-10 w-full h-auto max-h-[70vh] object-contain mx-auto"
              />
            </div>
          </motion.div>

          {/* Floating badges - 100% Natural */}
          <motion.div
            initial={{ opacity: 0, x: 80, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
            className="absolute top-8 right-4 md:top-12 md:right-12 lg:right-20 z-20"
          >
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, 4, 0, -4, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="glass-card px-5 py-4 rounded-2xl shadow-lg backdrop-blur-xl border border-primary/20"
            >
              <p className="text-base md:text-lg font-semibold flex items-center gap-2">
                <span className="text-xl">🍃</span> 
                <span className="text-gradient-warm">100% Natural</span>
              </p>
            </motion.div>
          </motion.div>

          {/* Floating badges - Premium Quality */}
          <motion.div
            initial={{ opacity: 0, x: -80, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1, type: "spring", stiffness: 100 }}
            className="absolute bottom-8 left-4 md:bottom-16 md:left-12 lg:left-20 z-20"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, -3, 0, 3, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="glass-card px-5 py-4 rounded-2xl shadow-lg backdrop-blur-xl border border-accent/20"
            >
              <p className="text-base md:text-lg font-semibold flex items-center gap-2">
                <span className="text-xl">⭐</span> 
                <span className="text-gradient-warm">Premium Quality</span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Content Section - Below Image */}
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center py-8 md:py-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-6"
          >
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium">Premium Artisan Ice Cream</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
          >
            Experience the
            <span className="block text-gradient-warm">Magic of Flavors</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            Indulge in our handcrafted premium ice creams made with the finest 
            ingredients from around the world. Every scoop is a journey.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/menu">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px hsla(340, 65%, 55%, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="btn-accent flex items-center justify-center gap-2 px-8 py-4 text-lg w-full sm:w-auto"
              >
                Order Now
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
            <Link to="/menu">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center justify-center gap-2 px-8 py-4 text-lg w-full sm:w-auto"
              >
                Explore Menu
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex items-center gap-8 md:gap-12 mt-12 justify-center flex-wrap"
          >
            {[
              { value: "50+", label: "Flavors" },
              { value: "100K+", label: "Happy Customers" },
              { value: "4.9", label: "Rating" },
            ].map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center"
                whileHover={{ scale: 1.1, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
