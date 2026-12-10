import logo from "./logo.png";
import cart from "./cart.png";
import search from "./search.png";
import footer_logo from "./footer_logo.png";
import playStore from "./playStore.png";
import apple from "./apple.png";
import login_img from "./login_img.png";
import emptyCart from "./EmptyCart.png";
import stripe from './stripe_logo.png'
import paytm from './paytm.png'


//best food image
import biryani from "./Biryani.avif";
import burger from "./Burger.avif";
import cake from "./Cake.avif";
import chinese from "./Chinese.avif";
import choleBhature from "./CholeBhature.avif";
import coffee from "./Coffee.avif";
import desserts from "./Desserts.avif";
import dosa from "./Dosa.avif";
import idli from "./Idli.avif";
import momo from "./Momo.avif";
import pasta from "./Pasta.avif";
import pastry from "./Pastry.avif";
import patty from "./Patty.avif";
import pizza from "./Pizza.avif";
import rolls from "./Rolls.avif";
import salad from "./Salad.avif";
import samosa from "./Samosa.avif";
import shawarma from "./Shawarma.avif";
import southIndian from "./South Indian.avif";
import pavBhaji from "./Pav Bhaji.avif";
import tea from "./Tea.avif";
import noodles from "./Noodles.avif";


//menutab  image
import allFood from './allFood.png'
import salad1 from "./salad.png";
import pizza1 from "./pizza.png";
import dosa2 from "./dosa.png";
import idli1 from "./idli.png";
import dessert from "./dessert.png";
import matarPaneer from "./matarPaneer.png";
import biryani2 from "./biryani.png";
import snacks from "./snacks.png";


const assets = {
  logo,
  footer_logo,
  cart,
  search,
  playStore,
  apple,
  login_img,
  emptyCart,
  allFood,
  stripe,
  paytm
};

const bestFood = [
  biryani,
  burger,
  cake,
  chinese,
  choleBhature,
  coffee,
  desserts,
  dosa,
  idli,
  momo,
  pasta,
  pastry,
  patty,
  pizza,
  rolls,
  salad,
  samosa,
  shawarma,
  southIndian,
  tea,
  pavBhaji,
  noodles,
];

const menu = [
  { _id: 14, category: "All", image: allFood },
  { _id: 1, category: "Salad", image: salad1 },
  { _id: 3, category: "Dosa", image: dosa2 },
  { _id: 5, category: "MatarPaneer", image: matarPaneer},
  { _id: 7, category: "Biryani", image: biryani2 },
  { _id: 9, category: "Snacks", image: snacks },
  { _id: 11, category: "Idli", image: idli1 },
  { _id: 12, category: "Desserts", image: dessert },
  { _id: 13, category: "Pizza", image: pizza1 },
  
];

// const food_list = [
//   {
//     _id: 1,
//     name: "Chicken Biryani",
//     image: food1,
//     price: 220,
//     description:
//       "Aromatic basmati rice cooked with spicy chicken and traditional Indian spices.",
//     quantity: 2,
//     category: "Biryani",
//   },
//   {
//     _id: 2,
//     name: "Classic Burger",
//     image: food2,
//     price: 149,
//     description:
//       "Juicy burger layered with a crispy patty, fresh lettuce and creamy sauce.",
//     quantity: 2,
//     category: "Burger",
//   },
//   {
//     _id: 3,
//     name: "Chocolate Cake",
//     image: food3,
//     price: 180,
//     description: "Soft chocolate cake topped with rich chocolate frosting.",
//     quantity: 2,
//     category: "Desserts",
//   },
//   {
//     _id: 4,
//     name: "Chinese Noodles",
//     image: food4,
//     price: 160,
//     description:
//       "Stir-fried noodles tossed with vegetables and Chinese sauces.",
//     quantity: 2,
//     category: "Chinese",
//   },
//   {
//     _id: 5,
//     name: "Chole Bhature",
//     image: food5,
//     price: 120,
//     description: "Spicy chickpea curry served with fluffy fried bhature.",
//     quantity: 2,
//     category: "North Indian",
//   },
//   {
//     _id: 6,
//     name: "Cold Coffee",
//     image: food6,
//     price: 99,
//     description:
//       "Refreshing chilled coffee blended with milk and creamy sweetness.",
//     quantity: 2,
//     category: "Beverages",
//   },
//   {
//     _id: 7,
//     name: "Chocolate Brownie",
//     image: dessert,
//     price: 110,
//     description:
//       "Rich chocolate brownie with a soft center and delicious cocoa flavor.",
//     quantity: 2,
//     category: "Desserts",
//   },
//   {
//     _id: 8,
//     name: "Masala Dosa",
//     image: dosa2,
//     price: 130,
//     description:
//       "Crispy dosa filled with spiced potato masala, served with chutney and sambar.",
//     quantity: 2,
//     category: "Dosa",
//   },
//   {
//     _id: 9,
//     name: "Idli Sambar",
//     image: food9,
//     price: 80,
//     description:
//       "Soft steamed rice cakes served with hot sambar and coconut chutney.",
//     quantity: 2,
//     category: "Idli",
//   },
//   {
//     _id: 10,
//     name: "Veg Momos",
//     image: food10,
//     price: 100,
//     description:
//       "Steamed dumplings filled with seasoned vegetables and served with spicy dip.",
//     quantity: 2,
//     category: "Chinese",
//   },
//   {
//     _id: 11,
//     name: "White Sauce Pasta",
//     image: food11,
//     price: 190,
//     description:
//       "Creamy pasta tossed in white sauce with herbs and vegetables.",
//     quantity: 2,
//     category: "Italian",
//   },
//   {
//     _id: 12,
//     name: "Fresh Cream Pastry",
//     image: food12,
//     price: 90,
//     description: "Light and fluffy pastry layered with fresh cream.",
//     quantity: 2,
//     category: "Desserts",
//   },
//   {
//     _id: 13,
//     name: "Veg Patty",
//     image: food13,
//     price: 45,
//     description:
//       "Golden crispy puff pastry stuffed with a spiced vegetable filling.",
//     quantity: 2,
//     category: "Snacks",
//   },
//   {
//     _id: 14,
//     name: "Margherita Pizza",
//     image: food3,
//     price: 199,
//     description:
//       "Classic pizza topped with mozzarella cheese, tomato sauce and Italian herbs.",
//     quantity: 2,
//     category: "Pizza",
//   },
//   {
//     _id: 15,
//     name: "Paneer Kathi Roll",
//     image: food15,
//     price: 140,
//     description:
//       "Flatbread wrapped around spicy paneer, onions and tangy sauces.",
//     quantity: 2,
//     category: "Rolls",
//   },
//   {
//     _id: 16,
//     name: "Salad",
//     image: salad2,
//     price: 140,
//     description:
//       "Flatbread wrapped around spicy paneer, onions and tangy sauces.",
//     quantity: 2,
//     category: "Salad",
//   },
//   {
//     _id: 16,
//     name: "Salad",
//     image: salad,
//     price: 140,
//     description:
//       "Flatbread wrapped around spicy paneer, onions and tangy sauces.",
//     quantity: 2,
//     category: "Salad",
//   },
//   {
//     _id: 16,
//     name: "Salad",
//     image: salad3,
//     price: 140,
//     description:
//       "Flatbread wrapped around spicy paneer, onions and tangy sauces.",
//     quantity: 2,
//     category: "Salad",
//   },
//   {
//     _id: 16,
//     name: "Salad",
//     image: salad4,
//     price: 140,
//     description:
//       "Flatbread wrapped around spicy paneer, onions and tangy sauces.",
//     quantity: 2,
//     category: "Salad",
//   },
//   {
//     _id: 16,
//     name: "Salad",
//     image: salad6,
//     price: 140,
//     description:
//       "Flatbread wrapped around spicy paneer, onions and tangy sauces.",
//     quantity: 2,
//     category: "Salad",
//   },
//   {
//     _id: 16,
//     name: "Salad",
//     image: salad9,
//     price: 140,
//     description:
//       "Flatbread wrapped around spicy paneer, onions and tangy sauces.",
//     quantity: 2,
//     category: "Salad",
//   },
//   {
//     _id: 16,
//     name: "Salad",
//     image: salad2,
//     price: 140,
//     description:
//       "Flatbread wrapped around spicy paneer, onions and tangy sauces.",
//     quantity: 2,
//     category: "Salad",
//   },
//   {
//     _id: 16,
//     name: "Salad",
//     image: salad2,
//     price: 140,
//     description:
//       "Flatbread wrapped around spicy paneer, onions and tangy sauces.",
//     quantity: 2,
//     category: "Salad",
//   },
//   {
//     _id: 16,
//     name: "Salad",
//     image: salad2,
//     price: 140,
//     description:
//       "Flatbread wrapped around spicy paneer, onions and tangy sauces.",
//     quantity: 2,
//     category: "Salad",
//   },
// ];

export { assets, bestFood, menu };
