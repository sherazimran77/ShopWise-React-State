// Static product data — in a real app this would come from an API.
// Using emojis as "images" keeps the project dependency-free and beginner friendly.

export const products = [
  // Electronics
  { id: 1, name: "Wireless Headphones", price: 4999, category: "Electronics", emoji: "🎧", rating: 4.5, reviews: 128 },
  { id: 2, name: "Mechanical Keyboard", price: 3499, category: "Electronics", emoji: "⌨️", rating: 4.7, reviews: 89 },
  { id: 3, name: "Webcam HD", price: 2199, category: "Electronics", emoji: "📷", rating: 4.2, reviews: 56 },
  { id: 4, name: "USB-C Hub", price: 1599, category: "Electronics", emoji: "🔌", rating: 4.4, reviews: 203 },

  // Books
  { id: 5, name: "Clean Code", price: 899, category: "Books", emoji: "📗", rating: 4.9, reviews: 512 },
  { id: 6, name: "The Pragmatic Programmer", price: 999, category: "Books", emoji: "📘", rating: 4.8, reviews: 430 },
  { id: 7, name: "You Don't Know JS", price: 699, category: "Books", emoji: "📙", rating: 4.6, reviews: 310 },

  // Stationery
  { id: 8, name: "Dot Grid Notebook", price: 349, category: "Stationery", emoji: "📓", rating: 4.3, reviews: 77 },
  { id: 9, name: "Gel Pen Set (10pcs)", price: 249, category: "Stationery", emoji: "🖊️", rating: 4.1, reviews: 145 },
  { id: 10, name: "Sticky Notes Pack", price: 199, category: "Stationery", emoji: "🗒️", rating: 4.0, reviews: 92 },

  // Snacks
  { id: 11, name: "Dark Chocolate Box", price: 599, category: "Snacks", emoji: "🍫", rating: 4.7, reviews: 288 },
  { id: 12, name: "Mixed Nuts Jar", price: 799, category: "Snacks", emoji: "🥜", rating: 4.5, reviews: 167 },
];

export const categories = ["All", "Electronics", "Books", "Stationery", "Snacks"];
