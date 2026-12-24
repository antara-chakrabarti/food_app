export const products = [
    { id: "bananas", name: "Fresh bananas", category: "Produce", unit: "6 pieces", price: 49, icon: "🍌" },
    { id: "tomatoes", name: "Farm tomatoes", category: "Produce", unit: "500 g", price: 35, icon: "🍅" },
    { id: "spinach", name: "Fresh spinach", category: "Produce", unit: "1 bunch", price: 29, icon: "🥬" },
    { id: "avocados", name: "Ripe avocados", category: "Produce", unit: "2 pieces", price: 119, icon: "🥑" },
    { id: "milk", name: "Farm fresh milk", category: "Dairy & Eggs", unit: "500 ml", price: 32, icon: "🥛" },
    { id: "eggs", name: "Free-range eggs", category: "Dairy & Eggs", unit: "6 pieces", price: 78, icon: "🥚" },
    { id: "paneer", name: "Fresh paneer", category: "Dairy & Eggs", unit: "200 g", price: 95, icon: "🧀" },
    { id: "bread", name: "Whole wheat bread", category: "Bakery", unit: "400 g", price: 45, icon: "🍞" },
    { id: "rice", name: "Basmati rice", category: "Pantry", unit: "1 kg", price: 139, icon: "🍚" },
    { id: "oats", name: "Rolled oats", category: "Pantry", unit: "500 g", price: 99, icon: "🥣" },
    { id: "honey", name: "Wildflower honey", category: "Pantry", unit: "250 g", price: 179, icon: "🍯" },
    { id: "oil", name: "Cold-pressed olive oil", category: "Pantry", unit: "250 ml", price: 249, icon: "🫒" },
];

export const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(price);
