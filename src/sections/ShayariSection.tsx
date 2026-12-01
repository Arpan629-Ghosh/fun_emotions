
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Shuffle, Sparkles } from "lucide-react";

import SectionHeading from "../components/common/SectionHeading";
import { shayari } from "../data/shayari";

type Category = "all" | "romantic" | "funny" | "emotional";

const categories: { label: string; value: Category }[] = [
  { label: "All Feelings", value: "all" },
  { label: "Romantic ❤️", value: "romantic" },
  { label: "Funny 😄", value: "funny" },
  { label: "Emotional 💌", value: "emotional" },
];

function ShayariSection() {
  const [activeCategory, setActiveCategory] =
    useState<Category>("all");

  const [highlightedId, setHighlightedId] = useState<string | null>(
    null
  );

  const filteredShayari = useMemo(() => {
    if (activeCategory === "all") return shayari;

    return shayari.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  const showRandomShayari = () => {
    if (filteredShayari.length === 0) return;

    const availableItems = filteredShayari.filter(
      (item) => item.id !== highlightedId
    );

    const source =
      availableItems.length > 0
        ? availableItems
        : filteredShayari;

    const randomIndex = Math.floor(Math.random() * source.length);

    setHighlightedId(source[randomIndex].id);
  };

  return (
    <section className="shayari-section" id="shayari">
      <div className="section-container">
        <SectionHeading
          eyebrow="A few words from my heart"
          title="Words Written for You"
          description="Some feelings are too beautiful to keep unspoken. So I turned a few of them into words."
        />

        <div className="shayari-intro">
          <Sparkles size={19} />
          <span>A little poetry collection for my Doraemon</span>
          <Heart size={17} fill="currentColor" />
        </div>

        <div
          className="shayari-filters"
          role="group"
          aria-label="Filter poetry by category"
        >
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              className={`shayari-filter ${
                activeCategory === category.value
                  ? "active"
                  : ""
              }`}
              onClick={() => {
                setActiveCategory(category.value);
                setHighlightedId(null);
              }}
              aria-pressed={activeCategory === category.value}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="shayari-grid">
          <AnimatePresence mode="popLayout">
            {filteredShayari.map((item, index) => (
              <motion.article
                key={item.id}
                className={`shayari-card ${
                  highlightedId === item.id
                    ? "shayari-highlighted"
                    : ""
                }`}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                }}
              >
                <div className="shayari-card-top">
                  <span className="shayari-category">
                    {item.category}
                  </span>
                  <Heart size={18} className="shayari-heart" />
                </div>

                <span className="shayari-quote-mark">“</span>

                <h3>{item.title}</h3>

                <p className="shayari-content">
                  {item.content}
                </p>

                <div className="shayari-card-footer">
                  <span>{item.language}</span>
                  <span>Made with love ❤️</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          className="random-shayari-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p>Can't choose a favourite? Let the universe decide.</p>

          <button
            type="button"
            className="random-shayari-button"
            onClick={showRandomShayari}
          >
            <Shuffle size={17} />
            Surprise Me With a Shayari
          </button>
        </motion.div>

        <div className="shayari-ending">
          <p>
            "If I could write a thousand poems, every single one
            would find its way back to you."
          </p>
          <Heart size={20} fill="currentColor" />
        </div>
      </div>
    </section>
  );
}

export default ShayariSection;
