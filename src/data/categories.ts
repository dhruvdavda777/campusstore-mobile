import { illustrations } from "./illustrations.ts";
export type Category = { id: string; name: string; image: string };
export const categories: Category[] = [
  { id: "stationery", name: "Lecture Kit", image: illustrations.stationery },
  { id: "snacks", name: "Study Snacks", image: illustrations.snacks },
  { id: "study", name: "Desk Buddies", image: illustrations.study },
  { id: "bottles", name: "Hydration Club", image: illustrations.bottles },
  { id: "room", name: "Room Refresh", image: illustrations.room },
];
