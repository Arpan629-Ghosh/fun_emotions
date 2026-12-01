
import { motion } from "motion/react";
import { ArrowDown, Heart, Sparkles } from "lucide-react";
import { birthdayConfig } from "../data/birthday";
import arpitaPortrait from "../assets/images/arpita/arpita-potrait.jpeg";
import rosePetal from "../assets/images/decorations/rose-petal.svg";
import pinkRose from "../assets/images/decorations/pink-rose.svg";
import heartDecoration from "../assets/images/decorations/heart.svg";
import sparkleDecoration from "../assets/images/decorations/sparkle.svg";

function HeroSection() {
  const { name, nickname, hero } = birthdayConfig;

  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-eyebrow">
            <Sparkles size={15} />
            {hero.eyebrow}
          </span>

          <h1>
            Happy Birthday,
            <span>{name.split(" ")[0]}!</span>
          </h1>

          <p className="hero-nickname">
            My favourite {nickname} <Heart size={18} fill="currentColor" />
          </p>

          <p className="hero-description">
            {hero.subtitle}
          </p>

          <a href="#calendar" className="primary-button">
            {hero.buttonText}
            <Heart size={17} fill="currentColor" />
          </a>

          <p className="hero-hindi">
            "Tum ho toh har din khoobsurat hai,
            tumse hi meri duniya mukammal hai."
          </p>
        </motion.div>

        <motion.div
          className="hero-photo-wrapper"
          initial={{ opacity: 0, scale: 0.85, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="hero-photo-frame">
            <img
              className="hero-photo-backdrop"
              src={arpitaPortrait}
              alt=""
              aria-hidden="true"
            />
            <div className="hero-photo-ornaments" aria-hidden="true">
              <div className="photo-ornaments-left">
                <span>
                  <img src={sparkleDecoration} alt="" />
                </span>
                <span>🌸</span>
                <span>
                  <img src={heartDecoration} alt="" />
                </span>
              </div>
              <div className="photo-ornaments-right">
                <span>💗</span>
                <span>
                  <img src={sparkleDecoration} alt="" />
                </span>
                <span>🌷</span>
              </div>
            </div>
            <img
              className="hero-photo-image"
              src={arpitaPortrait}
              alt="Arpita"
            />
          </div>

          <div className="photo-caption">
            <span>My favourite person</span>
            <Heart size={16} fill="currentColor" />
          </div>

          <div className="photo-decoration decoration-one">
            <img src={pinkRose} alt="" />
          </div>
          <div className="photo-decoration decoration-two">
            <img src={rosePetal} alt="" />
          </div>
        </motion.div>
      </div>

      <a href="#calendar" className="scroll-indicator">
        <span>Scroll to explore</span>
        <ArrowDown size={17} />
      </a>
    </section>
  );
}

export default HeroSection;
