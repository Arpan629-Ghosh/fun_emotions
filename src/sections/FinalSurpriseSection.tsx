import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Heart,
  Sparkles,
  Gift,
  Code2,
  Terminal,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { createPortal } from "react-dom";

import SectionHeading from "../components/common/SectionHeading";
import birthdayCake from "../assets/images/decorations/birthday-cake.svg";

const TOTAL_CANDLES = 5;

const confettiPieces = Array.from({ length: 35 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  delay: `${(index % 7) * 0.12}s`,
  duration: `${2 + (index % 5) * 0.4}s`,
}));

const flowerSymbols = ["🌸", "🌹", "🌷", "🌺", "💮", "🌼"];

const flowerPieces = Array.from({ length: 48 }, (_, index) => ({
  id: index,
  symbol: flowerSymbols[index % flowerSymbols.length],
  left: `${(index * 37 + 13) % 100}%`,
  delay: `${(index % 12) * 0.35}s`,
  duration: `${5 + (index % 6)}s`,
  size: `${18 + (index % 4) * 7}px`,
}));

function playBirthdaySound(): void {
  try {
    if (typeof window === "undefined" || !window.AudioContext) {
      return;
    }

    const audioContext = new window.AudioContext();

    const notes = [
      { frequency: 523.25, start: 0 },
      { frequency: 659.25, start: 0.18 },
      { frequency: 783.99, start: 0.36 },
      { frequency: 1046.5, start: 0.58 },
      { frequency: 783.99, start: 0.9 },
      { frequency: 1046.5, start: 1.15 },
    ];

    void audioContext.resume();

    notes.forEach(({ frequency, start }) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;

      gain.gain.setValueAtTime(0.0001, audioContext.currentTime + start);
      gain.gain.linearRampToValueAtTime(
        0.15,
        audioContext.currentTime + start + 0.04,
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + start + 0.45,
      );

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start(audioContext.currentTime + start);
      oscillator.stop(audioContext.currentTime + start + 0.5);
    });

    window.setTimeout(() => {
      void audioContext.close();
    }, 2200);
  } catch (error) {
    console.warn("Birthday sound could not be played:", error);
  }
}

function FinalSurpriseSection() {
  const [candles, setCandles] = useState<boolean[]>(
    () => Array(TOTAL_CANDLES).fill(true),
  );

  const [isSecretOpen, setIsSecretOpen] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const allCandlesExtinguished = candles.every((isLit) => !isLit);

  const extinguishedCount = candles.filter((isLit) => !isLit).length;

  const extinguishCandle = (index: number) => {
    if (!candles[index]) {
      return;
    }

    // Check whether this click extinguishes the final candle.
    const isFinalCandle = candles.every(
      (isLit, candleIndex) => candleIndex === index || !isLit,
    );

    setCandles((previous) =>
      previous.map((isLit, candleIndex) =>
        candleIndex === index ? false : isLit,
      ),
    );

    // Start the celebration after the final candle is extinguished.
    if (isFinalCandle) {
      playBirthdaySound();
    }
  };

  const relightCandles = () => {
    setCandles(Array(TOTAL_CANDLES).fill(true));
  };

  return (
    <>
      {allCandlesExtinguished &&
        !prefersReducedMotion &&
        createPortal(
          <div className="flower-shower" aria-hidden="true">
            {flowerPieces.map((flower) => (
              <span
                key={flower.id}
                className="falling-flower"
                style={{
                  left: flower.left,
                  animationDelay: flower.delay,
                  animationDuration: flower.duration,
                  fontSize: flower.size,
                }}
              >
                {flower.symbol}
              </span>
            ))}
          </div>,
          document.body,
        )}

      <section className="final-surprise-section" id="birthday-surprise">
        <div className="section-container">
          <SectionHeading
            eyebrow="The moment we've been waiting for"
            title="Make a Birthday Wish!"
            description="Five little flames, one big birthday wish. This moment belongs to you, Sona."
          />

          <motion.div
            className="birthday-message"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Sparkles size={20} />
            <p>Happy Birthday, My Doraemon!</p>
            <Heart size={20} fill="currentColor" />
          </motion.div>

          <div className="cake-celebration">
            <div className="cake-instruction">
              {allCandlesExtinguished
                ? "Your wish is ready to fly into the universe! ✨"
                : "Tap each candle to make your birthday wish."}
            </div>

            <div className="cake-wrapper">
              <div className="cake-candles">
                {candles.map((isLit, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`cake-candle ${
                      isLit ? "candle-lit" : "candle-extinguished"
                    }`}
                    onClick={() => extinguishCandle(index)}
                    disabled={!isLit || allCandlesExtinguished}
                    aria-label={
                      isLit
                        ? `Extinguish candle ${index + 1}`
                        : `Candle ${index + 1} extinguished`
                    }
                  >
                    {isLit && (
                      <motion.span
                        className="candle-flame"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={
                          prefersReducedMotion
                            ? { scale: 1, opacity: 1 }
                            : { scale: [1, 1.15, 1], opacity: 1 }
                        }
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 1.1,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }
                        }
                      />
                    )}
                    <span className="candle-wick" />
                    <span className="candle-body" />
                  </button>
                ))}
              </div>

              <div className="cake-top">
                <div className="cake-icing">
                  <span className="icing-drip drip-one" />
                  <span className="icing-drip drip-two" />
                  <span className="icing-drip drip-three" />
                  <span className="icing-drip drip-four" />
                  <span className="icing-drip drip-five" />
                </div>
                <div className="cake-decoration">
                  <Heart size={17} fill="currentColor" />
                  <span>আমার "তুমি আমায় আর ভালোই বাসনা"</span>
                  <Heart size={17} fill="currentColor" />
                </div>
              </div>

              <div className="cake-middle" />
              <div className="cake-bottom">
                <div className="cake-bottom-decoration">♥ ♥ ♥ ♥ ♥</div>
              </div>

              <div className="cake-plate" />
            </div>

            <p className="candle-progress">
              {extinguishedCount} of {TOTAL_CANDLES} candles extinguished
            </p>

            <div className="candle-progress-track">
              <motion.div
                className="candle-progress-fill"
                animate={{
                  width: `${(extinguishedCount / TOTAL_CANDLES) * 100}%`,
                }}
              />
            </div>

            <AnimatePresence>
              {allCandlesExtinguished && (
                <motion.div
                  className="birthday-wish-card"
                  initial={{ opacity: 0, y: 35, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.65 }}
                >
                  <div className="birthday-confetti">
                    {confettiPieces.map((piece) => (
                      <span
                        key={piece.id}
                        className="confetti-piece"
                        style={{
                          left: piece.left,
                          animationDelay: piece.delay,
                          animationDuration: piece.duration,
                        }}
                      />
                    ))}
                  </div>

                  <img
                    className="birthday-wish-cake"
                    src={birthdayCake}
                    alt=""
                  />

                  <h3>Happy Birthday to You! ❤️</h3>

                  <p>
                    May every dream you hold close come true. May your days be
                    filled with laughter, your heart with peace, and your life
                    with beautiful surprises.
                  </p>

                  <p className="birthday-wish-special">
                    Keep smiling, keep shining, and never stop being the
                    wonderful person you are.
                  </p>

                  <strong>Happy Birthday, Arpita! 🎂</strong>

                  <button
                    type="button"
                    className="replay-sound-button"
                    onClick={playBirthdaySound}
                  >
                    <Volume2 size={16} />
                    Play celebration sound again
                  </button>
                  <button
                    type="button"
                    className="relight-button"
                    onClick={relightCandles}
                  >
                    <RotateCcw size={16} />
                    Celebrate Again
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="birthday-closing">
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, -8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Gift size={34} />
            </motion.div>

            <h3>A little reminder...</h3>

            <p>
              You deserve all the happiness in this universe. Never forget how
              special you are.
            </p>

            <span>With love, always ❤️</span>
          </div>

          <div className="secret-developer-area">
            <button
              type="button"
              className="secret-trigger"
              onClick={() => setIsSecretOpen((previous) => !previous)}
              aria-expanded={isSecretOpen}
            >
              <Code2 size={16} />A little secret for curious minds
            </button>

            <AnimatePresence>
              {isSecretOpen && (
                <motion.div
                  className="developer-terminal"
                  initial={{ opacity: 0, height: 0, y: 15 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: 15 }}
                >
                  <div className="terminal-header">
                    <div className="terminal-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span>love.exe — terminal</span>
                    <Terminal size={15} />
                  </div>

                  <div className="terminal-content">
                    <p>
                      <span className="terminal-prompt">arpan@heart:~$</span>{" "}
                      npm run celebrate
                    </p>

                    <p className="terminal-success">
                      ✓ Birthday wishes loaded successfully.
                    </p>

                    <p className="terminal-success">
                      ✓ Happiness module activated.
                    </p>

                    <p className="terminal-success">✓ Doraemon mode enabled.</p>

                    <p className="terminal-output">
                      Error 404: A person more special than Arpita was not
                      found.
                    </p>

                    <p className="terminal-final">
                      Process completed with infinite love ❤️
                    </p>

                    <span className="terminal-cursor">_</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
export default FinalSurpriseSection;
