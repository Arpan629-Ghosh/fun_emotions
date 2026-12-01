
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Heart, ImagePlus } from "lucide-react";

import SectionHeading from "../components/common/SectionHeading";
import { memories } from "../data/memories";
import { loadMemoryImages } from "../utils/loadMemoryImages";
import type { Memory } from "../types/birthday.types";

interface SelectedMemory {
  memory: Memory;
  imageUrl?: string;
}

function MemoriesSection() {
  const [selectedMemory, setSelectedMemory] =
    useState<SelectedMemory | null>(null);

  const memoryImages = loadMemoryImages();

  useEffect(() => {
    if (!selectedMemory) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMemory(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMemory]);

  const openMemory = (memory: Memory, index: number) => {
    const imageUrl = memory.image || memoryImages[index];

    setSelectedMemory({
      memory,
      imageUrl: imageUrl || undefined,
    });
  };

  return (
    <section className="memories-section" id="memories">
      <div className="section-container">
        <SectionHeading
          eyebrow="Little pieces of my jaan"
          title="Too beautiful for my poor heart "
          description="Heyy, cutie! every little detail makes me fall deeper. ❤️"
        />

        <div className="memory-grid">
          {memories.map((memory, index) => {
            const imageUrl = memory.image || memoryImages[index];

            return (
              <motion.button
                key={memory.id}
                type="button"
                className="memory-card"
                onClick={() => openMemory(memory, index)}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                aria-label={`Open memory: ${memory.title}`}
              >
                <div className="memory-image-wrapper">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={memory.title}
                      className="memory-image"
                      loading="lazy"
                    />
                  ) : (
                    <div className="memory-placeholder">
                      <ImagePlus size={34} />
                      <span>Our memory goes here</span>
                    </div>
                  )}
                </div>

                <div className="memory-card-content">
                  <Heart size={15} className="memory-heart" />
                  <h3>{memory.title}</h3>
                  <p>{memory.description}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            className="memory-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={selectedMemory.memory.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setSelectedMemory(null)}
                aria-label="Close image preview"
              >
                <X size={22} />
              </button>

              {selectedMemory.imageUrl ? (
                <img
                  src={selectedMemory.imageUrl}
                  alt={selectedMemory.memory.title}
                  className="lightbox-image"
                />
              ) : (
                <div className="lightbox-placeholder">
                  <ImagePlus size={48} />
                  <h3>Your photo will appear here ❤️</h3>
                  <p>
                    Add a photograph to
                    <code> src/assets/images/memories/ </code>
                    and this preview will show it automatically.
                  </p>
                </div>
              )}

              <div className="lightbox-caption">
                <h3>{selectedMemory.memory.title}</h3>
                <p>{selectedMemory.memory.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default MemoriesSection;
