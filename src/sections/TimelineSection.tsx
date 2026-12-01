
import { motion } from "motion/react";
import {
  Heart,
  Sparkles,
  MessageCircle,
  Gift,
} from "lucide-react";

import SectionHeading from "../components/common/SectionHeading";
import { timeline } from "../data/timeline";

function getDaysSinceRelationshipStarted(): number {
  const startDate = Date.UTC(2026, 2, 1);

  const now = new Date();
  const today = Date.UTC(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  return Math.max(
    0,
    Math.floor((today - startDate) / (1000 * 60 * 60 * 24))
  );
}

function TimelineSection() {
  const daysTogether = getDaysSinceRelationshipStarted();

  const getIcon = (icon: string) => {
    switch (icon) {
      case "heart":
        return <Heart size={20} />;
      case "sparkles":
        return <Sparkles size={20} />;
      case "message":
        return <MessageCircle size={20} />;
      case "gift":
        return <Gift size={20} />;
      default:
        return <Heart size={20} />;
    }
  };

  return (
    <section className="timeline-section" id="story">
      <div className="section-container">
        <SectionHeading
          eyebrow="Every love story has a beginning"
          title="The Story of Us"
          description="Some dates become special because of the beautiful memories attached to them."
        />

        <motion.div
          className="relationship-counter"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Heart size={24} fill="currentColor" />
          <div>
            <span className="counter-number">{daysTogether}</span>
            <span className="counter-label">
              days since our story began
            </span>
          </div>
          <Heart size={24} fill="currentColor" />
        </motion.div>

        <div className="timeline-list">
          {timeline.map((item, index) => (
            <motion.article
              key={item.id}
              className={`timeline-item ${
                index % 2 === 0 ? "timeline-left" : "timeline-right"
              }`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <div className="timeline-marker">
                {getIcon(item.icon)}
              </div>

              <div className="timeline-card">
                <span className="timeline-date">{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Heart
                  className="timeline-card-heart"
                  size={17}
                  fill="currentColor"
                />
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          className="timeline-ending"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          And this is only the beginning of our story...
          <Heart size={17} fill="currentColor" />
        </motion.p>
      </div>
    </section>
  );
}

export default TimelineSection;
