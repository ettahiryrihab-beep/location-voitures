export const SITE = {
  name: "DRAGOHOUSE",
  heroImage: "/images/porsche-hero.jpg", // photo Porsche en fond du hero
  phone: "+212 600 000 000",
  email: "contact@dragohouse.ma",
  cities: ["Agadir", "Casablanca", "Marrakech", "Rabat", "Tanger"],
};

export const BRANDS = ["Mercedes", "Porsche", "BMW", "Audi", "Range Rover", "Lamborghini", "Ferrari", "Bentley"];

export const CATEGORIES = ["Tous", "Sport", "SUV", "Berline"];

// Données de démo (utilisées si l'API Laravel n'est pas lancée)
export const FALLBACK_CARS = [
  { id: 1, name: "Mercedes-AMG GT", image: "/cars/mercedes-amg-gt.jpg", category: "Sport", price_per_day: 2500, seats: 2, transmission: "Auto", fuel: "Essence" },
  { id: 2, name: "Porsche 911", image: "/cars/porsche-911.jpg", category: "Sport", price_per_day: 2800, seats: 2, transmission: "Auto", fuel: "Essence" },
  { id: 3, name: "BMW M4", image: "/cars/bmw-m4.jpg", category: "Sport", price_per_day: 1800, seats: 4, transmission: "Auto", fuel: "Essence" },
  { id: 4, name: "Range Rover Sport", image: "/cars/range-rover-sport.jpg", category: "SUV", price_per_day: 2200, seats: 5, transmission: "Auto", fuel: "Diesel" },
  { id: 5, name: "Audi Q8", image: "/cars/audi-q8.jpg", category: "SUV", price_per_day: 1700, seats: 5, transmission: "Auto", fuel: "Diesel" },
  { id: 6, name: "Mercedes Classe S", image: "/cars/mercedes-classe-s.jpg", category: "Berline", price_per_day: 2000, seats: 5, transmission: "Auto", fuel: "Diesel" },
  { id: 7, name: "Audi R8", image: "/cars/audi-r8.jpg", category: "Sport", price_per_day: 1800, seats: 2, transmission: "Auto", fuel: "Essence" },
  { id: 8, name: "Dacia Duster", image: "/cars/dacia-duster.jpg", category: "SUV", price_per_day: 400, seats: 5, transmission: "Manuelle", fuel: "Diesel" },
];