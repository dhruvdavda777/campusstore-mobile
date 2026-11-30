import { illustrations } from "./illustrations.ts";
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
export const products: Product[] = [
  {
    id: "lecture-notebook",
    categoryId: "stationery",
    name: "The Lecture Notebook",
    price: 89,
    quantity: "160 ruled pages",
    image: illustrations.stationery,
  },
  {
    id: "exam-pens",
    categoryId: "stationery",
    name: "Exam Day Gel Pens",
    price: 60,
    quantity: "Pack of 3 · blue ink",
    image: illustrations.stationery,
  },
  {
    id: "trail-mix",
    categoryId: "snacks",
    name: "Library Trail Mix",
    price: 75,
    quantity: "100 g pouch",
    image: illustrations.snacks,
  },
  {
    id: "oat-cookies",
    categoryId: "snacks",
    name: "Midnight Oat Cookies",
    price: 45,
    quantity: "Pack of 6",
    image: illustrations.snacks,
  },
  {
    id: "desk-lamp",
    categoryId: "study",
    name: "After Hours Desk Lamp",
    price: 449,
    quantity: "1 lamp · warm light",
    image: illustrations.study,
  },
  {
    id: "desk-organizer",
    categoryId: "study",
    name: "Tidy Desk Organizer",
    price: 159,
    quantity: "1 organizer · 3 slots",
    image: illustrations.study,
  },
  {
    id: "steel-bottle",
    categoryId: "bottles",
    name: "All Day Steel Bottle",
    price: 299,
    quantity: "750 ml · forest green",
    image: illustrations.bottles,
  },
  {
    id: "travel-mug",
    categoryId: "bottles",
    name: "8 AM Travel Mug",
    price: 249,
    quantity: "350 ml · reusable",
    image: illustrations.bottles,
  },
];
