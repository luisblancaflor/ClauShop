/*
  ============================================================
  CLAUSHOP — PRODUCT LIST
  Dito mo i-edit ang mga product, presyo, at description.
  - bestSeller: true  -> lalabas sa "Best Sellers" sa Home
  - category: "nativity" | "wreaths" | "ornaments" | "decor"
  - NOTE: ang mga may "TODO price" ay placeholder lang na presyo.
          Palitan mo ng tamang presyo bago i-upload.
  ============================================================
*/
window.CLAUSHOP_PRODUCTS = [
  {
    id: "nativity-set-a",
    name: "The Birth of Jesus Set A",
    price: 105.23,
    category: "nativity",
    image: "assets/images/nativity-set-a.jpg",
    desc: "Hand-painted Holy Family figurine with Mary, Joseph and baby Jesus.",
    bestSeller: true
  },
  {
    id: "nativity-set-b",
    name: "The Birth of Jesus Set B",
    price: 150.23,
    category: "nativity",
    image: "assets/images/nativity-set-b.jpg",
    desc: "A tender Holy Family centerpiece, perfect for your Christmas table.",
    bestSeller: true
  },
  {
    id: "stable-full-set",
    name: "The Stable Full Set",
    price: 359.0,
    category: "nativity",
    image: "assets/images/stable-full-set.jpg",
    desc: "Complete manger with the Holy Family, Three Kings, angel and animals.",
    bestSeller: true
  },
  {
    id: "nutcracker",
    name: "Nutcracker (S, M, L)",
    price: 156.0,
    category: "decor",
    image: "assets/images/nutcracker.jpg",
    desc: "Classic red and gold toy soldier. Available in small, medium and large.",
    bestSeller: true
  },
  {
    id: "candy-canes",
    name: "Hanging Reusable Candy Canes",
    price: 60.0,
    category: "ornaments",
    image: "assets/images/candy-canes.jpg",
    desc: "Set of reusable hanging candy canes with gold bows. Tree-ready.",
    bestSeller: true
  },
  {
    id: "wreath-ornaments",
    name: "Christmas Wreath with Ornaments",
    price: 108.65,
    category: "wreaths",
    image: "assets/images/wreath-ornaments.jpg",
    desc: "Full evergreen wreath with red bow, gold and red baubles and pinecones.",
    bestSeller: true
  },
  {
    id: "wreath-lights",
    name: "Christmas Wreath with Lights",
    price: 189.0, // TODO price
    category: "wreaths",
    image: "assets/images/wreath-lights.jpg",
    desc: "Pre-lit wreath with a burgundy ribbon. Makes your door glow."
  },
  {
    id: "leaf-garland",
    name: "Leaf Garland with Ornaments",
    price: 135.0, // TODO price
    category: "wreaths",
    image: "assets/images/leaf-garland.jpg",
    desc: "Lush leaf swag with red and gold ornaments and berries."
  },
  {
    id: "assorted-balls",
    name: "Assorted Christmas Balls",
    price: 120.0, // TODO price
    category: "ornaments",
    image: "assets/images/assorted-balls.jpg",
    desc: "A big pack of festive red and green baubles in mixed patterns."
  },
  {
    id: "gold-red-balls",
    name: "Gold and Red Christmas Balls",
    price: 95.0, // TODO price
    category: "ornaments",
    image: "assets/images/gold-red-balls.jpg",
    desc: "Elegant glass drop ornaments in gold and red."
  },
  {
    id: "red-stocking",
    name: "Cute Red Christmas Stocking",
    price: 85.0, // TODO price
    category: "decor",
    image: "assets/images/red-stocking.jpg",
    desc: "Soft velvet-look red stocking with a bow. Ready for Santa."
  },
  {
    id: "door-sign",
    name: "Merry Christmas Door Sign",
    price: 99.0, // TODO price
    category: "decor",
    image: "assets/images/door-sign.jpg",
    desc: "Hanging red wooden-style sign to greet every guest."
  },
  {
    id: "snowman",
    name: "Mini Snowman Decor",
    price: 110.0, // TODO price
    category: "decor",
    image: "assets/images/snowman.jpg",
    desc: "Cuddly snowman with top hat, red scarf and twig arms."
  }
];

window.CLAUSHOP_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "nativity", label: "Nativity" },
  { id: "wreaths", label: "Wreaths & Garlands" },
  { id: "ornaments", label: "Ornaments" },
  { id: "decor", label: "Home Decor" }
];

/* Settings ng shop */
window.CLAUSHOP_CONFIG = {
  email: "claushop@gmail.com",
  facebookUrl: "https://www.facebook.com/",   // TODO: palitan ng link ng FB page
  instagramUrl: "https://www.instagram.com/claushop/",
  currency: "Php"
};
