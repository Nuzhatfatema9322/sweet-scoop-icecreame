import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Copy, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { offers } from "@/data/products";
import { toast } from "sonner";

const OffersSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [slidesPerView, setSlidesPerView] = useState(1);

  useEffect(() => {
    const updateSlidesPerView = () => {
      if (window.innerWidth >= 1280) {
        setSlidesPerView(4);
      } else if (window.innerWidth >= 1024) {
        setSlidesPerView(3);
      } else if (window.innerWidth >= 768) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(1);
      }
    };

    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView);
    return () => window.removeEventListener("resize", updateSlidesPerView);
  }, []);

  const maxIndex = Math.max(0, offers.length - slidesPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(`Code ${code} copied!`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const slideWidth = 100 / slidesPerView;

  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Today's <span className="text-primary">Offers</span>
          </h2>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`p-2 rounded-full transition-colors ${
                currentIndex === 0 
                  ? "bg-secondary/50 text-muted-foreground cursor-not-allowed" 
                  : "bg-secondary hover:bg-secondary/80"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex}
              className={`p-2 rounded-full transition-colors ${
                currentIndex >= maxIndex 
                  ? "bg-secondary/50 text-muted-foreground cursor-not-allowed" 
                  : "bg-secondary hover:bg-secondary/80"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex"
            animate={{ x: `-${currentIndex * slideWidth}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {offers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex-shrink-0 px-3"
                style={{ width: `${slideWidth}%` }}
              >
                <div
                  className={`relative overflow-hidden rounded-2xl p-6 md:p-8 bg-gradient-to-br ${offer.color} h-full min-h-[180px] shadow-lg`}
                >
                  {/* Decorative circles */}
                  <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/20" />
                  <div className="absolute -right-5 -bottom-5 w-24 h-24 rounded-full bg-white/15" />
                  <div className="absolute left-4 top-4 w-16 h-16 rounded-full bg-white/10" />

                  <div className="relative z-10">
                    <h3 className="font-display text-2xl md:text-3xl font-bold mb-2 text-white drop-shadow-md">
                      {offer.title}
                    </h3>
                    <p className="text-white/90 mb-4 font-medium">{offer.description}</p>
                    
                    <button
                      onClick={() => copyCode(offer.code)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/25 hover:bg-white/35 transition-colors backdrop-blur-sm text-white font-semibold"
                    >
                      <span className="font-mono font-bold">{offer.code}</span>
                      {copiedCode === offer.code ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-primary w-6"
                  : "bg-secondary hover:bg-primary/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSlider;
