// Products array
export const products = [
  {
    id: 1,
    name: "Friday Cosmetics Hydrating Face Cream (50ml)",
    price: 18500,
    bestSeller: false,
    imageUrl:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80",
    categoryId: "face-care",
  },
  {
    id: 2,
    name: "Friday Cosmetics Micellar Cleansing Water",
    price: 8500,
    bestSeller: false,
    imageUrl:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
    categoryId: "cleansers",
  },
  {
    id: 3,
    name: "Friday Cosmetics Vitamin C Brightening Serum",
    price: 22500,
    bestSeller: false,
    imageUrl:
      "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=800&q=80",
    categoryId: "serums",
  },
  {
    id: 4,
    name: "Friday Cosmetics Matte Finish Foundation",
    price: 19500,
    bestSeller: false,
    imageUrl:
      "https://images.unsplash.com/photo-1590156209181-1e5b6b6f6c89?auto=format&fit=crop&w=800&q=80",
    categoryId: "makeup",
  },
  {
    id: 5,
    name: "Friday Cosmetics Nourishing Body Lotion",
    price: 48500,
    bestSeller: false,
    imageUrl:
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=800&q=80",
    categoryId: "body-care",
  },
  {
    id: 6,
    name: "Friday Cosmetics Sensitive Skin Facial Cleanser",
    price: 15800,
    bestSeller: false,
    imageUrl:
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80",
    categoryId: "cleansers",
  },
  {
    id: 7,
    name: "Friday Cosmetics Overnight Repair Face Cream",
    price: 12000,
    bestSeller: false,
    imageUrl:
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
    categoryId: "face-care",
  },
  {
    id: 8,
    name: "Friday Cosmetics Luxury Lipstick Collection",
    price: 18500,
    bestSeller: true,
    imageUrl:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    categoryId: "makeup",
  },
  {
    id: 9,
    name: "Friday Cosmetics Daily Moisturising Sunscreen SPF 50",
    price: 8500,
    bestSeller: true,
    imageUrl:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=800&q=80",
    categoryId: "sun-care",
  },
  {
    id: 10,
    name: "Friday Cosmetics Deep Hydration Face Mask",
    price: 22500,
    bestSeller: true,
    imageUrl:
      "https://images.unsplash.com/photo-1612817288780-b6dffb7c99b3?auto=format&fit=crop&w=800&q=80",
    categoryId: "face-masks",
  },
  {
    id: 11,
    name: "Friday Cosmetics Aloe Vera Facial Toner",
    price: 19500,
    bestSeller: true,
    imageUrl:
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80",
    categoryId: "toners",
  },
  {
    id: 12,
    name: "Friday Cosmetics Intensive Night Repair Serum",
    price: 48500,
    bestSeller: true,
    imageUrl:
      "https://images.unsplash.com/photo-1615396899839-c99c121888b0?auto=format&fit=crop&w=800&q=80",
    categoryId: "serums",
  },
  {
    id: 13,
    name: "Friday Cosmetics Everyday Moisturising Cream",
    price: 15800,
    bestSeller: true,
    imageUrl:
      "https://images.unsplash.com/photo-1608248597128-6b6d91a2b85f?auto=format&fit=crop&w=800&q=80",
    categoryId: "face-care",
  },
  {
    id: 14,
    name: "Friday Cosmetics Lightweight BB Cream",
    price: 12000,
    bestSeller: true,
    imageUrl:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
    categoryId: "makeup",
  },
  {
    id: 15,
    name: "Friday Cosmetics Gentle Exfoliating Scrub",
    price: 24800,
    bestSeller: true,
    imageUrl:
      "https://images.unsplash.com/photo-1611930021592-a8cfd5319ceb?auto=format&fit=crop&w=800&q=80",
    categoryId: "exfoliators",
  },
  {
    id: 16,
    name: "Friday Cosmetics Premium Anti-Aging Serum",
    price: 24800,
    bestSeller: true,
    imageUrl:
      "https://images.unsplash.com/photo-1615397349835-5e5b48e8f8ff?auto=format&fit=crop&w=800&q=80",
    categoryId: "serums",
  },
];

// Dummy cosmetics categories (replaces API call)
export const dummyCategories = [
  { id: "1", attributes: { name: "Face Care", products_count: 428 } },
  {
    id: "2",
    attributes: { name: "Cleansers & Makeup Removers", products_count: 312 },
  },
  {
    id: "3",
    attributes: { name: "Makeup", products_count: 189 },
  },
  { id: "4", attributes: { name: "Body Care", products_count: 156 } },
  { id: "5", attributes: { name: "Sun Care", products_count: 97 } },
  { id: "6", attributes: { name: "Sensitive Skin", products_count: 134 } },
  {
    id: "7",
    attributes: { name: "Value Sets & Bundles", products_count: 201 },
  },
  { id: "8", attributes: { name: "New Arrivals", products_count: 68 } },
];
