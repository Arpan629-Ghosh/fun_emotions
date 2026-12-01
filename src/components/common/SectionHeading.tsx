
import { Heart } from "lucide-react";
import { motion } from "motion/react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <span className="section-eyebrow">
        <Heart size={14} fill="currentColor" />
        {eyebrow}
      </span>

      <h2>{title}</h2>

      <p>{description}</p>
    </motion.div>
  );
}

export default SectionHeading;
