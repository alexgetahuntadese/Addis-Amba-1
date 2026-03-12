import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Landmark, TreePine, Mountain } from "lucide-react";

const attractions = [
  { icon: Landmark, name: "attractions.museum.name", desc: "attractions.museum.desc" },
  { icon: TreePine, name: "attractions.sheger.name", desc: "attractions.sheger.desc" },
  { icon: Mountain, name: "attractions.entoto.name", desc: "attractions.entoto.desc" },
];

const AttractionsSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.about")} —</p>
          <h2 className="text-3xl md:text-5xl font-bold">{t("attractions.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {attractions.map(({ icon: Icon, name, desc }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/40 transition-colors"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{t(name)}</h3>
              <p className="text-muted-foreground text-sm">{t(desc)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AttractionsSection;
