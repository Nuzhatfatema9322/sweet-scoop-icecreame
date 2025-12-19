import { Product, Review } from "@/types/Product";
import chocolateIcecream from "@/assets/chocolate-icecream.jpg";
import strawberryIcecream from "@/assets/strawberry-icecream.jpg";
import vanillaIcecream from "@/assets/vanilla-icecream.jpg";
import matchaIcecream from "@/assets/matcha-icecream.jpg";
import blueberryIcecream from "@/assets/blueberry-icecream.jpg";
import mangoIcecream from "@/assets/mango-icecream.jpg";
import pistachioIcecream from "@/assets/pistachio-icecream.jpg";

export const categories = [
  "All",
  "Classic",
  "Premium",
  "Fruity",
  "Special",
  "Sundae",
  "Shake",
];

export const products: Product[] = [
  {
    id: "1",
    name: "Belgian Chocolate Delight",
    description: "Rich, creamy Belgian dark chocolate ice cream with chocolate chips and fudge swirls",
    price: 149,
    originalPrice: 199,
    image: chocolateIcecream,
    category: "Premium",
    rating: 4.9,
    reviews: 234,
    isBestseller: true,
    discount: 25,
    sizes: [
      { name: "Small", price: 149 },
      { name: "Medium", price: 249 },
      { name: "Large", price: 349 },
    ],
  },
  {
    id: "2",
    name: "Fresh Strawberry Bliss",
    description: "Creamy strawberry ice cream made with real strawberries and whipped cream",
    price: 129,
    image: strawberryIcecream,
    category: "Fruity",
    rating: 4.8,
    reviews: 189,
    isNew: true,
    sizes: [
      { name: "Small", price: 129 },
      { name: "Medium", price: 229 },
      { name: "Large", price: 329 },
    ],
  },
  {
    id: "3",
    name: "Vanilla Caramel Dream",
    description: "Classic Madagascar vanilla bean ice cream with salted caramel swirl",
    price: 119,
    image: vanillaIcecream,
    category: "Classic",
    rating: 4.7,
    reviews: 312,
    sizes: [
      { name: "Small", price: 119 },
      { name: "Medium", price: 219 },
      { name: "Large", price: 319 },
    ],
  },
  {
    id: "4",
    name: "Premium Matcha Green Tea",
    description: "Authentic Japanese matcha ice cream with ceremonial grade green tea",
    price: 179,
    originalPrice: 229,
    image: matchaIcecream,
    category: "Premium",
    rating: 4.9,
    reviews: 156,
    isBestseller: true,
    discount: 22,
    sizes: [
      { name: "Small", price: 179 },
      { name: "Medium", price: 279 },
      { name: "Large", price: 379 },
    ],
  },
  {
    id: "5",
    name: "Wild Blueberry Burst",
    description: "Tangy and sweet wild blueberry ice cream with real berry pieces",
    price: 139,
    image: blueberryIcecream,
    category: "Fruity",
    rating: 4.6,
    reviews: 98,
    isNew: true,
    sizes: [
      { name: "Small", price: 139 },
      { name: "Medium", price: 239 },
      { name: "Large", price: 339 },
    ],
  },
  {
    id: "6",
    name: "Alphonso Mango Paradise",
    description: "Luscious Alphonso mango ice cream with mango chunks and ripple",
    price: 159,
    image: mangoIcecream,
    category: "Fruity",
    rating: 4.8,
    reviews: 267,
    isBestseller: true,
    sizes: [
      { name: "Small", price: 159 },
      { name: "Medium", price: 259 },
      { name: "Large", price: 359 },
    ],
  },
  {
    id: "7",
    name: "Sicilian Pistachio Cream",
    description: "Premium Sicilian pistachio ice cream with roasted pistachio pieces",
    price: 189,
    originalPrice: 249,
    image: pistachioIcecream,
    category: "Premium",
    rating: 4.9,
    reviews: 178,
    discount: 24,
    sizes: [
      { name: "Small", price: 189 },
      { name: "Medium", price: 289 },
      { name: "Large", price: 389 },
    ],
  },
  {
    id: "8",
    name: "Classic Chocolate Sundae",
    description: "Triple chocolate sundae with hot fudge, whipped cream and cherry",
    price: 249,
    image: chocolateIcecream,
    category: "Sundae",
    rating: 4.7,
    reviews: 145,
    sizes: [
      { name: "Regular", price: 249 },
      { name: "Large", price: 349 },
    ],
  },
];

export const reviews: Review[] = [
  {
    id: "1",
    userName: "Priya Sharma",
    rating: 5,
    comment: "The matcha ice cream is absolutely divine! Authentic Japanese flavor that reminds me of my trip to Kyoto. Best ice cream in town!",
    date: "2024-12-10",
  },
  {
    id: "2",
    userName: "Rahul Verma",
    rating: 5,
    comment: "Fast delivery and the chocolate sundae was perfect! Will definitely order again. Great packaging too.",
    date: "2024-12-09",
  },
  {
    id: "3",
    userName: "Anita Desai",
    rating: 4,
    comment: "Loved the mango ice cream! Real alphonso flavor. Could be a bit creamier but still amazing!",
    date: "2024-12-08",
  },
  {
    id: "4",
    userName: "Vikram Singh",
    rating: 5,
    comment: "Best pistachio ice cream I've ever had! The chunks of real pistachios make it so special.",
    date: "2024-12-07",
  },
];

export const offers = [
  {
    id: "1",
    title: "Flat 30% OFF",
    description: "On orders above ₹500",
    code: "SWEET30",
    color: "from-rose via-rose-dark to-primary",
  },
  {
    id: "2",
    title: "Buy 2 Get 1 Free",
    description: "On all Premium flavors",
    code: "B2G1",
    color: "from-gold via-accent to-cream-dark",
  },
  {
    id: "3",
    title: "Free Delivery",
    description: "On your first order",
    code: "FIRST",
    color: "from-primary via-rose to-rose-dark",
  },
  {
    id: "4",
    title: "Weekend Special",
    description: "Extra 20% on Sundaes",
    code: "WEEKEND20",
    color: "from-cream-dark via-gold to-accent",
  },
  {
    id: "5",
    title: "Family Pack",
    description: "₹200 OFF on 4+ items",
    code: "FAMILY200",
    color: "from-rose-dark via-primary to-rose",
  },
  {
    id: "6",
    title: "Student Offer",
    description: "15% OFF with student ID",
    code: "STUDENT15",
    color: "from-accent via-gold to-cream-dark",
  },
];
