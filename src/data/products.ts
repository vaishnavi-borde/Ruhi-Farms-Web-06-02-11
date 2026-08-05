export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  origin: string;
  weight: string;
  isFeatured?: boolean;
};

export const products: Product[] = [
  { id: 1, name: "Premium Cashew", price: 280, image: "/images/cashews-v2.png", category: "Dry Fruits", description: "Rich, buttery, and perfectly crunchy organic cashews.", origin: "Goa, India", weight: "200 g", isFeatured: true },
  { id: 2, name: "Premium Cashew (Family Pack)", price: 1300, image: "/images/cashews-v2.png", category: "Dry Fruits", description: "Rich, buttery, and perfectly crunchy organic cashews in a value pack.", origin: "Goa, India", weight: "1 kg" },
  { id: 3, name: "Premium Afghan Almonds", price: 250, image: "/images/almonds-v2.png", category: "Dry Fruits", description: "Sourced directly from the valleys of Afghanistan, packed with essential nutrients.", origin: "Afghanistan", weight: "200 g", isFeatured: true },
  { id: 4, name: "Pistachios (Pista)", price: 280, image: "/images/pistachios-v2.png", category: "Dry Fruits", description: "Lightly salted and roasted to perfection.", origin: "Iran", weight: "200 g" },
  { id: 5, name: "Kashmiri Walnuts", price: 470, image: "/images/walnuts-v2.png", category: "Dry Fruits", description: "Brain-boosting walnuts directly from the pristine valleys of Kashmir.", origin: "Kashmir, India", weight: "200 g" },
  { id: 6, name: "Dried Cranberries", price: 290, image: "/images/cranberries-v2.png", category: "Dry Fruits", description: "Sweet and tangy dried cranberries, perfect for snacking or baking.", origin: "USA", weight: "200 g" },
  { id: 7, name: "Dried Blueberries", price: 250, image: "/images/blueberries-v3.png", category: "Dry Fruits", description: "Antioxidant-rich premium dried blueberries.", origin: "USA", weight: "200 g" },
  
  { id: 8, name: "Organic Turmeric Powder", price: 100, image: "/images/turmeric-v3.png", category: "Spices", description: "High curcumin content turmeric powder with a vibrant golden hue.", origin: "Satara, India", weight: "250 g", isFeatured: true },
  { id: 9, name: "Organic Turmeric Powder (Bulk)", price: 190, image: "/images/turmeric-v3.png", category: "Spices", description: "High curcumin content turmeric powder.", origin: "Satara, India", weight: "500 g" },
  { id: 10, name: "Guntur Chilli Powder", price: 310, image: "/images/chilli-v3.png", category: "Spices", description: "Authentic, fiery red Guntur chilli powder for the perfect spice kick.", origin: "Guntur, India", weight: "500 g" },
  
  { id: 11, name: "Pure Himalayan Shilajit", price: 890, image: "/images/shilajit-v3.png", category: "Himalayan Special", description: "100% pure and authentic Shilajit resin sourced from high altitudes.", origin: "Himalayas", weight: "20 g", isFeatured: true },
  { id: 12, name: "Premium Saffron (Kesar)", price: 499, image: "/images/saffron-v3.png", category: "Himalayan Special", description: "Grade A Kashmiri Saffron threads.", origin: "Kashmir, India", weight: "1 g" },
  { id: 13, name: "Premium Saffron (Kesar)", price: 2299, image: "/images/saffron-v3.png", category: "Himalayan Special", description: "Grade A Kashmiri Saffron threads in a larger pack.", origin: "Kashmir, India", weight: "5 g" },
  
  { id: 14, name: "Alphonso Mangoes", price: 1200, image: "/images/mango-v3.png", category: "Seasonal", description: "The king of fruits! Handpicked, naturally ripened, and bursting with sweet, tropical flavor.", origin: "Ratnagiri, Maharashtra", weight: "1 Dozen", isFeatured: true },
];

export const categories = ["All", "Dry Fruits", "Spices", "Himalayan Special", "Best Sellers", "Seasonal"];
