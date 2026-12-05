export type CategoryPhoto = {
  name: string;
  image: string;
};

/** Preset photos. The database stores only this path. The browser loads the file from the link. */
export const CATEGORY_PHOTOS: CategoryPhoto[] = [
  { name: "Main Course", image: "/categories/library/main-course.jpg" },
  { name: "Starters", image: "/categories/library/starters.jpg" },
  { name: "Pizza", image: "/categories/library/pizza.jpg" },
  { name: "Snacks", image: "/categories/library/snacks.jpg" },
  { name: "Drinks", image: "/categories/library/drinks.jpg" },
  { name: "Desserts", image: "/categories/library/desserts.jpg" },
  { name: "Burgers", image: "/categories/library/burger.jpg" },
  { name: "Water", image: "/categories/library/water.jpg" },
  { name: "Momos", image: "/categories/library/momos.jpg" },
  { name: "Noodles", image: "/categories/library/noodles.jpg" },
  { name: "Sandwich", image: "/categories/library/sandwich.jpg" },
  { name: "Rolls & Wraps", image: "/categories/library/rolls.jpg" },
  { name: "Fries", image: "/categories/library/fries.jpg" },
  { name: "Biryani & Rice", image: "/categories/library/biryani.jpg" },
  { name: "South Indian", image: "/categories/library/dosa.jpg" },
  { name: "Indian Sweets", image: "/categories/library/sweets.jpg" },
  { name: "Tea & Coffee", image: "/categories/library/tea-coffee.jpg" },
  { name: "Milkshakes", image: "/categories/library/milkshakes.jpg" },
  { name: "Chinese", image: "/categories/library/chinese.jpg" },
  { name: "Pasta", image: "/categories/library/pasta.jpg" },
  { name: "Kebabs", image: "/categories/library/kebabs.jpg" },
  { name: "Ice Cream", image: "/categories/library/ice-cream.jpg" },
  { name: "Salads", image: "/categories/library/salad.jpg" },
  { name: "Breads", image: "/categories/library/breads.jpg" },
];

const allowed = new Set(CATEGORY_PHOTOS.map((photo) => photo.image));

export function categoryPhoto(value: string) {
  return allowed.has(value) ? value : null;
}
