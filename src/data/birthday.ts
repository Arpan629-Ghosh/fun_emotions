
export const birthdayConfig = {
  name: "Arpita Jana",
  nickname: "Doraemon",

  birthday: {
    day: 28,
    month: 11, // JavaScript months are zero-indexed.
    year: 2026,
  },

  relationship: {
    startDate: "2026-03-01",
    title: "The Day Our Story Began",
    description:
      "One beautiful day, one unexpected proposal, and one late-night conversation that changed everything.",
  },

  hero: {
    eyebrow: "A little universe made just for you",
    title: "Happy Birthday, My Favourite Person!",
    subtitle:
      "To the girl who made my ordinary days feel extraordinary.",
    buttonText: "Explore Your Surprise",
  },

  navigation: [
    { label: "Home", href: "#home" },
   
    { label: "Memories", href: "#memories" },
     { label: "Our Story", href: "#story" },
    { label: "Shayari", href: "#shayari" },
    { label: "Love Letter", href: "#letter" },
    { label: "Birthday Surprise", href: "#birthday-surprise" },
  ],
} as const;
