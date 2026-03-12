import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { UtensilsCrossed, Users, Sparkles, ConciergeBell, Wifi, HeadphonesIcon } from "lucide-react";

const amenities = [
  { icon: UtensilsCrossed, name: "amenities.restaurant", desc: "amenities.restaurant.desc" },
  { icon: Users, name: "amenities.meeting", desc: "amenities.meeting.desc" },
  { icon: Sparkles, name: "amenities.housekeeping", desc: "amenities.housekeeping.desc" },
  { icon: ConciergeBell, name: "amenities.roomservice", desc: "amenities.roomservice.desc" },
  { icon: Wifi, name: "amenities.wifi", desc: "amenities.wifi.desc" },
  { icon: HeadphonesIcon, name: "amenities.frontdesk", desc: "amenities.frontdesk.desc" },
];

const AmenitiesSection = () => {
  const { t } = useLanguage();

  return (
    <section id="amenities" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.amenities")} —</p>
          <h2 className="text-3xl md:text-5xl font-bold">{t("amenities.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {amenities.map(({ icon: Icon, name, desc }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-5 text-center hover:border-primary/40 hover:bg-card/80 transition-all group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-sm md:text-base mb-1">{t(name)}</h3>
              <p className="text-muted-foreground text-xs md:text-sm">{t(desc)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
