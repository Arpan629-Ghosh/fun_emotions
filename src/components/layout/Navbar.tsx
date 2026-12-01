
import { useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { birthdayConfig } from "../../data/birthday";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <motion.header
      className="navbar"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <a href="#home" className="navbar-brand" onClick={closeMenu}>
        <Heart size={20} fill="currentColor" />
        <span>Forever Yours</span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {birthdayConfig.navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <button
        className="mobile-menu-button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {birthdayConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  closeMenu();

                  if (window.location.hash !== item.href) {
                    window.history.pushState(null, "", item.href);
                  }

                  window.requestAnimationFrame(() => {
                    window.requestAnimationFrame(() => {
                      document
                        .getElementById(item.href.slice(1))
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                    });
                  });
                }}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
