const bakeryMenu = [
  {
    name: "Butter croissant",
    description: "Flaky golden layers, baked fresh for the morning.",
    image: "assets/croissants.jpg",
    imageAlt: "Golden croissants with a dusting of flour",
    badge: "MORNING FAVOURITE",
    tag: "FRESH FROM THE OVEN"
  },
  {
    name: "Sourdough loaf",
    description: "Slow-fermented, crisp crust, soft open crumb.",
    image: "assets/bakery-hero.jpg",
    imageAlt: "A selection of freshly baked artisan bread",
    badge: "FROM THE OVEN",
    tag: "FROM THE OVEN"
  },
  {
    name: "Raspberry cream cake",
    description: "Soft layers, silky cream, and bright seasonal berries.",
    image: "assets/berry-cake.jpg",
    imageAlt: "Cream cake topped with fresh raspberries",
    badge: "SEASONAL FAVOURITE",
    tag: "SEASONAL PICK"
  },
  {
    name: "Cinnamon bun",
    description: "Soft spirals of cinnamon sugar finished with a light vanilla glaze.",
    image: "assets/cinnamon-roll.jpg",
    imageAlt: "Freshly baked cinnamon rolls on parchment paper",
    badge: "BAKED THIS MORNING",
    tag: "MORNING FAVOURITE"
  },
  {
    name: "Blueberry muffin",
    description: "A tender, golden muffin filled with juicy blueberries.",
    image: "assets/blueberry-muffin.jpg",
    imageAlt: "Blueberry muffins cooling on a wire rack",
    badge: "FRESHLY BAKED",
    tag: "BAKER'S PICK"
  },
  {
    name: "Chocolate chip cookie",
    description: "Chewy in the middle, crisp at the edges, with dark chocolate.",
    image: "assets/chocolate-chip-cookie.jpg",
    imageAlt: "Homemade chocolate chip cookie",
    badge: "A LITTLE TREAT",
    tag: "BAKERY CLASSIC"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = bakeryMenu;
}

if (typeof window !== "undefined") {
  window.bakeryMenu = bakeryMenu;
}
