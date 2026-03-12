import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import img1 from "@/assets/hotel-exterior.jpg";
import img2 from "@/assets/hotel-room1.png";
import img3 from "@/assets/hotel-room2.jpg";
import img4 from "@/assets/hotel-lounge.jpg";
import img5 from "@/assets/hotel-hallway.jpg";

const images = [
  { src: img1, alt: "Hotel Exterior", span: "md:col-span-2 md:row-span-2" },
  { src: img2, alt: "Standard Room", span: "" },
  { src: img3, alt: "Double Room", span: "" },
  { src: img4, alt: "Lounge Area", span: "md:col-span-2" },
  { src: img5, alt: "Hallway", span: "" },
];

const GallerySection = () => {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-3">— {t("nav.gallery")} —</p>
          <h2 className="text-3xl md:text-5xl font-bold">{t("gallery.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-5xl mx-auto">
          {images.map(({ src, alt, span }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`overflow-hidden rounded-xl ${span} aspect-square`}
            >
              <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
