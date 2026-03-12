import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import room1 from "@/assets/hotel-room1.png";
import room2 from "@/assets/hotel-room2.jpg";

const PHONE = "tel:+251911397256";

const RoomsSection = () => {
  const { t } = useLanguage();

  const rooms = [
    { img: room1, name: "rooms.standard.name", desc: "rooms.standard.desc" },
    { img: room2, name: "rooms.double.name", desc: "rooms.double.desc" },
  ];

  return (
    <section id="rooms" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.rooms")} —</p>
          <h2 className="text-3xl md:text-5xl font-bold">{t("rooms.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {rooms.map(({ img, name, desc }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/40 transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={img}
                  alt={t(name)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{t(name)}</h3>
                <p className="text-muted-foreground mb-5">{t(desc)}</p>
                <a
                  href={PHONE}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {t("rooms.book")}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsSection;
