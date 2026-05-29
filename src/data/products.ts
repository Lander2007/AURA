export type ProductBadge = "NEW" | "BESTSELLER" | "LOW STOCK";
export type ProductCategory = "Running" | "Training" | "Footwear" | "Accessories" | "Yoga";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  badge?: ProductBadge;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Zenith Running Jacket",
    category: "Running",
    price: 189,
    image: "/product-jacket.png",
    badge: "NEW",
  },
  {
    id: "p2",
    name: "Apex Training Shorts",
    category: "Training",
    price: 74,
    image: "/product-shorts.png",
    badge: "BESTSELLER",
  },
  {
    id: "p3",
    name: "Zenith Elite Runner",
    category: "Footwear",
    price: 219,
    image: "/product-shoe.png",
    badge: "NEW",
  },
  {
    id: "p4",
    name: "Velocity Pro Jacket",
    category: "Running",
    price: 215,
    image: "/cat-running.png",
  },
  {
    id: "p5",
    name: "Carbon Sprint Shorts",
    category: "Training",
    price: 89,
    image: "/cat-training.png",
    badge: "LOW STOCK",
  },
  {
    id: "p6",
    name: "Aura Trail Shoe",
    category: "Footwear",
    price: 179,
    image: "/feature-shoe.png",
    badge: "BESTSELLER",
  },
  {
    id: "p7",
    name: "Flux Arm Warmers",
    category: "Accessories",
    price: 38,
    image: "/ugc-5.png",
    badge: "NEW",
  },
  {
    id: "p8",
    name: "Zenith Crop Top",
    category: "Yoga",
    price: 65,
    image: "/cat-yoga.png",
  },
  {
    id: "p9",
    name: "Veil Running Cap",
    category: "Accessories",
    price: 42,
    image: "/ugc-1.png",
    badge: "LOW STOCK",
  },
];

export const testimonials = [
  {
    id: "t1",
    name: "Maya Chen",
    sport: "Ultra Marathon",
    quote:
      "AURA gear changed my relationship with distance. I don't just run anymore — I transcend. The Zenith jacket kept me going through 80 miles of mountain terrain without a single complaint.",
    rating: 5,
    image: "/athlete-1.png",
  },
  {
    id: "t2",
    name: "Jordan Reeves",
    sport: "Triathlon",
    quote:
      "Every piece is engineered beyond what I thought was possible. The compression fits like a second skin — it's the only brand that keeps up with how hard I push.",
    rating: 5,
    image: "/athlete-2.png",
  },
  {
    id: "t3",
    name: "Sage Nakamura",
    sport: "Yoga / Movement",
    quote:
      "Finally, sportswear that matches the intention I bring to practice. AURA is as much about how you feel as how you perform. There's a spiritual quality to the design.",
    rating: 5,
    image: "/athlete-3.png",
  },
];

export const stats = [
  { value: 4.9, label: "★ Average Rating", suffix: "" },
  { value: 1.8, label: "Million Athletes", suffix: "M+" },
  { value: 120, label: "Countries Worldwide", suffix: "" },
  { value: 2025, label: "Carbon Neutral Goal", suffix: "" },
];

export const categories = [
  {
    id: "c1",
    name: "Running",
    count: 48,
    image: "/cat-running.png",
    href: "#",
  },
  {
    id: "c2",
    name: "Training",
    count: 36,
    image: "/cat-training.png",
    href: "#",
  },
  {
    id: "c3",
    name: "Yoga",
    count: 24,
    image: "/cat-yoga.png",
    href: "#",
  },
  {
    id: "c4",
    name: "Outdoors",
    count: 30,
    image: "/cat-outdoors.png",
    href: "#",
  },
];

export const ugcImages = [
  { id: "u1", src: "/ugc-1.png", likes: 2341, comments: 87 },
  { id: "u2", src: "/ugc-2.png", likes: 1820, comments: 54 },
  { id: "u3", src: "/ugc-3.png", likes: 3105, comments: 132 },
  { id: "u4", src: "/ugc-4.png", likes: 987,  comments: 41 },
  { id: "u5", src: "/ugc-5.png", likes: 2760, comments: 99 },
  { id: "u6", src: "/ugc-1.png", likes: 1540, comments: 63 },
];
