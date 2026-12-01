
import { Heart, Sparkles, ArrowUp } from "lucide-react";
import { motion } from "motion/react";
import { birthdayConfig } from "../../data/birthday";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-content">
        <motion.div
          className="footer-heart"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Heart size={32} fill="currentColor" />
        </motion.div>

        <p className="footer-eyebrow">
          A little universe made just for you
        </p>

        <h2>
          Made with love for{" "}
          <span>{birthdayConfig.name}</span>
        </h2>

        <p className="footer-message">
          From the beautiful beginning on March 1,
          to all the beautiful moments still waiting for us.
          This little corner of the internet will always be yours.
        </p>

        <div className="footer-divider">
          <span />
          <Sparkles size={17} />
          <span />
        </div>

        <p className="footer-closing">
          Happy Birthday, {birthdayConfig.nickname}! ❤️
        </p>

        <button
          type="button"
          className="footer-top-button"
          onClick={scrollToTop}
        >
          <ArrowUp size={17} />
          Back to the beginning
        </button>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Made with{" "}
          <Heart size={13} fill="currentColor" /> and lots of love.
        </p>
        <p>One website. One special person. Infinite memories.</p>
      </div>
    </footer>
  );
}

export default Footer;
