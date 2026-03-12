import { useLanguage } from "@/contexts/LanguageContext";
import { Phone, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import heroImg from "@/assets/hotel-exterior.jpg";

const PHONE = "tel:+251911397256";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Addis Amba Hotel exterior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary text-sm md:text-base tracking-[0.3em] uppercase mb-4">
            ★ ★ ★ ★
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-2">
            <span className="gold-gradient">{t("hero.title")}</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mt-4 mb-8 font-ethiopic">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={PHONE}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/20"
            >
              <Phone className="w-5 h-5" />
              {t("hero.cta")}
            </a>
            <button
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 border border-primary/30 text-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary/10 transition-all"
            >
              {t("hero.explore")}
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-8 h-8 text-primary/60" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
