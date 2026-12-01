
import { useState } from "react";
import { Heart, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const YEAR = 2026;
const MONTH = 11;
const BIRTHDAY = 28;

const monthName = new Intl.DateTimeFormat("en", {
  month: "long",
}).format(new Date(YEAR, MONTH, 1));

const firstDay = new Date(YEAR, MONTH, 1).getDay();
const totalDays = new Date(YEAR, MONTH + 1, 0).getDate();

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function CalendarSection() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const days = Array.from(
    { length: firstDay + totalDays },
    (_, index) => {
      return index < firstDay ? null : index - firstDay + 1;
    }
  );

  return (
    <section className="calendar-section" id="calendar">
      <div className="calendar-card">
        <div className="calendar-heading">
          <div>
            <span className="eyebrow">A date to remember</span>
            <h2>{monthName} {YEAR}</h2>
          </div>

          <div className="calendar-heart">
            <Heart fill="currentColor" size={23} />
          </div>
        </div>

        <div className="calendar-grid">
          {weekdays.map((day) => (
            <span className="calendar-weekday" key={day}>
              {day}
            </span>
          ))}

          {days.map((day, index) => {
            const isBirthday = day === BIRTHDAY;

            return (
              <button
                key={index}
                type="button"
                disabled={day === null}
                className={`calendar-day ${
                  isBirthday ? "birthday-heart" : ""
                }`}
                onClick={() => day && setSelectedDay(day)}
                aria-label={
                  day
                    ? `${day} December${isBirthday ? ", birthday" : ""}`
                    : "Empty calendar cell"
                }
              >
                {day}

                {isBirthday && (
                  <Heart
                    className="calendar-day-heart"
                    size={11}
                    fill="currentColor"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="calendar-footer">
          <Sparkles size={16} />
          <span>Some dates are more beautiful than others.</span>
        </div>
      </div>

      <AnimatePresence>
        {selectedDay !== null && (
          <motion.div
            className="calendar-message"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <button
              className="message-close"
              onClick={() => setSelectedDay(null)}
              aria-label="Close calendar message"
            >
              <X size={16} />
            </button>

            {selectedDay === BIRTHDAY ? (
              <>
                <Heart fill="currentColor" />
                <h3>28 December ❤️</h3>
                <p>
                  The world became a little more beautiful
                  on the day you were born, Arpita.
                </p>
              </>
            ) : (
              <>
                <Sparkles />
                <h3>{selectedDay} December</h3>
                <p>
                  Just another day to be grateful that
                  you're in my world.
                </p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default CalendarSection;
