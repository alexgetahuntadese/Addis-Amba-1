import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { MapPin, DollarSign, Heart, Star } from "lucide-react";

const AboutSection = () => {
  const { t } = useLanguage();

  const highlights = [
    { icon: DollarSign, key: "about.highlight1" },
    { icon: MapPin, key: "about.highlight2" },
    { icon: Heart, key: "about.highlight3" },
  ];

  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.about")} —</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">{t("about.title")}</h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-10">{t("about.desc")}</p>

          {/* Rating */}
          <div className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-6 py-3 mb-12">
            <div className="flex gap-0.5">
              {[1, 2, 3].map((i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
              <Star className="w-5 h-5 fill-primary/60 text-primary" />
              <Star className="w-5 h-5 text-primary/30" />
            </div>
            <span className="text-foreground font-semibold">3.8</span>
            <span className="text-muted-foreground text-sm">— {t("about.rating")}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {highlights.map(({ icon: Icon, key }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">{t(key)}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
