
export interface Shayari {
  id: string;
  title: string;
  content: string;
  category: "romantic" | "funny" | "emotional";
  language: "English" | "Hindi" | "Bengali";
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  date?: string;
  image: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
  icon: "heart" | "sparkles" | "message" | "gift";
}




