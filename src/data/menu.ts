import { MenuItem, Accompaniment } from "@/types/menu";
import sandwichImg from "@/assets/sandwich-new.jpg";
import paniniImg from "@/assets/panini-new.jpg";
import tacosImg from "@/assets/tacos-new.jpg";
import boxPouletImg from "@/assets/box-poulet.jpg";
import saladeFruitsImg from "@/assets/salade-fruits.jpg";

export const menuItems: MenuItem[] = [
  // Sandwichs
  {
    id: "sandwich-500",
    name: "Sandwich 500",
    description: "Pain frais garni de légumes et sauce maison",
    price: 500,
    image: sandwichImg,
    category: "Sandwichs",
  },
  {
    id: "sandwich-1000",
    name: "Sandwich 1000",
    description: "Sandwich garni avec viande, légumes frais et sauces",
    price: 1000,
    image: sandwichImg,
    category: "Sandwichs",
  },
  // Panini
  {
    id: "panini-classique",
    name: "Panini Classique",
    description: "Pain panini grillé avec fromage fondu et garnitures",
    price: 1000,
    image: paniniImg,
    category: "Panini",
  },
  // Tacos
  {
    id: "tacos",
    name: "Tacos",
    description: "Tacos généreux avec viande, frites, fromage et sauces",
    price: 2500,
    image: tacosImg,
    category: "Tacos",
  },
  // Box Poulet KFC
  {
    id: "box-kfc-4",
    name: "Box KFC 4 Pièces",
    description: "4 pièces de poulet croustillant + frites + boisson",
    price: 3500,
    image: boxPouletImg,
    category: "Box Poulet",
  },
  {
    id: "box-kfc-6",
    name: "Box KFC 6 Pièces",
    description: "6 pièces de poulet croustillant + frites + sauces + boisson",
    price: 5500,
    image: boxPouletImg,
    category: "Box Poulet",
  },
  // Desserts
  {
    id: "salade-fruits",
    name: "Salade de Fruits",
    description: "Pot de fruits frais de saison",
    price: 1500,
    image: saladeFruitsImg,
    category: "Desserts",
  },
];

export const accompaniments: Accompaniment[] = [
  { id: "piment", name: "Piment", price: 0 },
  { id: "mayonnaise", name: "Mayonnaise", price: 0 },
  { id: "ketchup", name: "Ketchup", price: 0 },
  { id: "sauce-blanche", name: "Sauce Blanche", price: 0 },
  { id: "sauce-algerienne", name: "Sauce Algérienne", price: 0 },
  { id: "sauce-samurai", name: "Sauce Samouraï", price: 0 },
  { id: "fromage-extra", name: "Fromage Extra", price: 200 },
  { id: "viande-extra", name: "Viande Extra", price: 500 },
];

export const categories = [
  "Tous",
  "Sandwichs",
  "Panini",
  "Tacos",
  "Box Poulet",
  "Desserts",
];
