export type Collection = {
  id: string;
  name: string;
  description: string;
  ctaText: string;
  image: string;
  video: string;
  products: Product[];
};

export type Product = {
  id: string;
  title: string;
  category: string;
  price: number;
  currency: string;
  image: string;
};

export const collections: Collection[] = [
  {
    id: "stella",
    name: "DISCOVER YOUR EDGE",
    description:
      "A daring new collection designed for the bold and the beautiful.",
    ctaText: "SHOP THE LOOK",
    image: "/img 2.png", // fashion model in red
    video: "about collection",
    products: [
      {
        id: "p1",
        title: "red sunset",
        category: "sunglasses",
        price: 240,
        currency: "EUR",
        image:
          "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&auto=format&fit=crop&q=60",
      },
      {
        id: "p2",
        title: "open dress",
        category: "apparel",
        price: 680,
        currency: "EUR",
        image:
          "https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=400&auto=format&fit=crop&q=60",
      },
      {
        id: "p3",
        title: "leather bag",
        category: "accessories",
        price: 450,
        currency: "EUR",
        image:
          "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400&auto=format&fit=crop&q=60",
      },
    ],
  },
  {
    id: "loria",
    name: "ELEVATE EVERYDAY",
    description:
      "Transform your daily style with refined elegance and unmatched comfort.",
    ctaText: "EXPLORE COLLECTION",
    image: "/img 1.png", // fashion model
    video: "about collection",
    products: [
      {
        id: "p4",
        title: "noir shades",
        category: "sunglasses",
        price: 290,
        currency: "EUR",
        image:
          "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&auto=format&fit=crop&q=60",
      },
      {
        id: "p5",
        title: "silk scarf",
        category: "accessories",
        price: 150,
        currency: "EUR",
        image:
          "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&auto=format&fit=crop&q=60",
      },
      {
        id: "p6",
        title: "gold hoops",
        category: "jewelry",
        price: 320,
        currency: "EUR",
        image:
          "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&auto=format&fit=crop&q=60",
      },
    ],
  },
];
