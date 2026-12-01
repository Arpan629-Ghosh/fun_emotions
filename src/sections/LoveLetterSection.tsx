
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Heart, MailOpen } from "lucide-react";

import SectionHeading from "../components/common/SectionHeading";
import { loveLetter } from "../data/letter";
import envelopeDecoration from "../assets/images/decorations/envelope.svg";

function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const paragraphsToShow =
    isOpen && prefersReducedMotion
      ? loveLetter.paragraphs.length
      : visibleParagraphs;

  useEffect(() => {
    if (!isOpen || prefersReducedMotion) return;

    let current = 0;

    const intervalId = window.setInterval(() => {
      current += 1;
      setVisibleParagraphs(current);

      if (current >= loveLetter.paragraphs.length) {
        window.clearInterval(intervalId);
      }
    }, 1100);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isOpen, prefersReducedMotion]);

  const handleToggle = () => {
    if (isOpen) setVisibleParagraphs(0);
    setIsOpen((previous) => !previous);
  };

  return (
    <section className="love-letter-section" id="letter">
      <div className="section-container">
        <SectionHeading
          eyebrow="Something from my heart"
          title="A Letter Just for You"
          description="Some feelings deserve more than a message. They deserve a letter."
        />

        <div className="letter-intro">
          <img src={envelopeDecoration} alt="" />
          <span>A little something for you, Satrur bou</span>
          <Heart size={17} fill="currentColor" />
        </div>

        <div className={`envelope-scene ${isOpen ? "envelope-open" : ""}`}>
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-envelope"
                className="envelope-wrapper"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: 30 }}
                transition={{ duration: 0.4 }}
              >
                <div className="envelope">
                  <div className="envelope-back" />
                  <div className="envelope-flap" />
                  <div className="envelope-front" />

                  <div className="envelope-seal">
                    <Heart size={26} fill="currentColor" />
                  </div>

                  <div className="envelope-address">
                    <span>To my favourite person</span>
                    <strong>Arpita Jana</strong>
                  </div>
                </div>

                <motion.button
                  type="button"
                  className="open-letter-button"
                  onClick={handleToggle}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <MailOpen size={18} />
                  Open My Letter
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="opened-letter"
                className="letter-paper"
                initial={{ opacity: 0, y: 35, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 25, scale: 0.9 }}
                transition={{ duration: 0.65 }}
              >
                <div className="letter-paper-decoration">
                  <Heart size={18} fill="currentColor" />
                  <span>A little piece of my heart</span>
                  <Heart size={18} fill="currentColor" />
                </div>

                <div className="letter-body">
                  <h3>{loveLetter.recipient}</h3>

                  {loveLetter.paragraphs.map((paragraph, index) => (
                    <AnimatePresence key={index}>
                      {index < paragraphsToShow && (
                        <motion.p
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.55 }}
                        >
                          {paragraph}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  ))}

                  {paragraphsToShow === loveLetter.paragraphs.length && (
                    <motion.div
                      className="letter-signature"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <p>{loveLetter.closing}</p>
                      <strong>{loveLetter.signature}</strong>
                      <p className="letter-postscript">
                        {loveLetter.postscript}
                      </p>
                    </motion.div>
                  )}
                </div>

                <div className="letter-bottom-decoration">
                  Made with love, only for you ❤️
                </div>

                <button
                  type="button"
                  className="close-letter-button"
                  onClick={handleToggle}
                >
                  Close Letter
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.p
          className="letter-footer-message"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          No matter how many words I write, you will always be more
          special than words can describe.
        </motion.p>
      </div>
    </section>
  );
}

export default LoveLetterSection;
