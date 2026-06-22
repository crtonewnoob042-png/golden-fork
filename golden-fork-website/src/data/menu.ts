import { Flame, UtensilsCrossed, ChefHat, Heart, Star } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface MenuItem {
  id?: number
  name: string
  description: string
  price: number
  popular?: boolean
  special?: boolean
  vegetarian?: boolean
}

export interface MenuCategory {
  id: string
  name: string
  icon: LucideIcon
  data: MenuItem[]
}

export const menuData = {
  arabicCorner: [
    { id: 95, name: "BBQ Platter (Full)", description: "4 to 5 persons serving", price: 4299, popular: true },
    { id: 96, name: "BBQ Platter (Half)", description: "2 to 3 persons serving", price: 2199, popular: true },
    { id: 97, name: "Beef Sihari Kabab", description: "Premium beef kabab", price: 1699 },
    { id: 98, name: "Mutton Chops", description: "Tender mutton chops", price: 1699 },
    { id: 99, name: "Murgh Malai Boti", description: "Creamy chicken boti", price: 1299, popular: true },
    { id: 100, name: "Murgh Cheese Kabab", description: "6 pieces", price: 1250 },
    { id: 101, name: "Murgh Yeshm Kabab", description: "4 pieces", price: 1050 },
    { id: 102, name: "Beef Seekh Kabab", description: "6 pieces", price: 950 },
    { id: 103, name: "Charcoal Wings", description: "6 pieces", price: 950 },
    { id: 104, name: "Murgh Gola Kabab", description: "8 pieces", price: 950 },
    { id: 105, name: "Murgh Seekh Kabab", description: "4 pieces", price: 850 },
    { id: 106, name: "Murgh Tikka Boti", description: "6 pieces", price: 799 },
    { id: 107, name: "Murgh Malai Tikka", description: "Leg / Breast", price: 550 },
    { id: 108, name: "Classic Chicken Tikka", description: "Leg / Breast", price: 450 },
    { id: 109, name: "Mutton Mandi", description: "3 to 4 persons serving", price: 5999, popular: true },
    { id: 110, name: "Chicken Kabsa Rice", description: "3 to 4 persons serving", price: 3299 },
    { id: 111, name: "Al Basho Boti", description: "8 pieces", price: 1499 },
    { id: 112, name: "Shoesh Tawaq", description: "8 pieces", price: 1399 },
  ],
  karahiHandi: [
    { id: 113, name: "Dum Pukht Rakra", description: "One day before ordering", price: 3999, special: true },
    { id: 114, name: "Mutton Shahiwani Karahi", description: "Signature dish", price: 3999, popular: true },
    { id: 115, name: "Kadai Karan Namkeen", description: "Traditional recipe", price: 3699 },
    { id: 116, name: "Daal Murg Karahi", description: "Half / Full available", price: 3699 },
    { id: 117, name: "Mutton Karahi", description: "Classic mutton karahi", price: 3699, popular: true },
    { id: 118, name: "Mutton Buns Ghosht", description: "Slow cooked specialty", price: 2799 },
    { id: 119, name: "Chicken Shahiwari Karahi", description: "Half / Full available", price: 2099 },
    { id: 120, name: "Dum Qeema (Mutton)", description: "Dum cooked mince", price: 2050 },
    { id: 121, name: "Chicken Karahi", description: "Half / Full available", price: 1899, popular: true },
    { id: 122, name: "Daal Murg Shorba", description: "2 persons serving", price: 1099 },
    { id: 123, name: "Patiala Handi", description: "Rich creamy handi", price: 1599 },
    { id: 124, name: "Smoke Handi", description: "Smoky flavored handi", price: 1599 },
    { id: 125, name: "Murgh Makhan Handi", description: "Buttery chicken handi", price: 1599 },
    { id: 126, name: "Murgh Achari Handi", description: "Pickled chicken handi", price: 1599 },
    { id: 127, name: "Brain Handi", description: "Specialty brain curry", price: 1499 },
    { id: 128, name: "Brinjal Masala (Mutton)", description: "Mutton with brinjal", price: 1499 },
    { id: 129, name: "Tikka Masala", description: "Classic tikka curry", price: 1299 },
    { id: 130, name: "Kadai Masala", description: "Kadai style curry", price: 1299 },
    { id: 131, name: "Daal Makhani", description: "Creamy black lentils", price: 599, vegetarian: true },
    { id: 132, name: "Palak Paneer", description: "Spinach with cottage cheese", price: 599, vegetarian: true },
    { id: 133, name: "Mix Vegetable", description: "Seasonal vegetables", price: 599, vegetarian: true },
  ],
  naanRoti: [
    { id: 134, name: "Qeema Naan", description: "Minced meat stuffed naan", price: 419, popular: true },
    { id: 135, name: "Chicken Naan", description: "Chicken stuffed naan", price: 349 },
    { id: 136, name: "Achari Naan", description: "Pickle flavored naan", price: 249 },
    { id: 137, name: "Kabuli Naan", description: "Afghan style naan", price: 179 },
    { id: 138, name: "Garlic Naan", description: "Garlic butter naan", price: 139, popular: true },
    { id: 139, name: "Rogni Naan", description: "Ghee brushed naan", price: 119 },
    { id: 140, name: "Kaliwargi Naan", description: "Traditional naan", price: 79 },
    { id: 141, name: "Khamoori Roti", description: "Soft tandoori roti", price: 59 },
    { id: 142, name: "Sada Naan", description: "Plain naan", price: 59 },
    { id: 143, name: "Sada Roti", description: "Plain roti", price: 39 },
  ],
  lawazmaat: [
    { id: 144, name: "Zeera Raita", description: "Cumin yogurt", price: 140 },
    { id: 145, name: "Mint Raita", description: "Mint yogurt", price: 140 },
    { id: 146, name: "Khaara Raita", description: "Spiced yogurt", price: 120 },
    { id: 147, name: "Tamatar Chutney", description: "Tomato chutney", price: 120 },
    { id: 148, name: "Khubani Chutney", description: "Apricot chutney", price: 120 },
    { id: 149, name: "Afghani Chutney", description: "Afghan style chutney", price: 120 },
    { id: 150, name: "Imli Chutney", description: "Tamarind chutney", price: 99 },
    { id: 151, name: "Achar", description: "Pickle", price: 99 },
  ],
  desserts: [
    { id: 152, name: "Sizzling Brownie", description: "Hot brownie with ice cream", price: 1199, popular: true },
    { id: 153, name: "Molten Lava", description: "Chocolate lava cake", price: 899 },
    { id: 154, name: "Punjabi Khoor", description: "Traditional sweet", price: 599 },
    { id: 155, name: "Nutella Naan", description: "Nutella stuffed naan", price: 499, popular: true },
    { id: 156, name: "Gulab Jamun", description: "Classic Indian sweet", price: 499 },
    { id: 157, name: "Shahi Tukray", description: "Royal bread pudding", price: 499 },
  ],
  coldBeverages: [
    { id: 158, name: "Cold Coffee", description: "Refreshing cold coffee", price: 700 },
    { id: 159, name: "Lotus Milkshake", description: "Lotus biscuit shake", price: 600, popular: true },
    { id: 160, name: "Pina Colada", description: "Tropical delight", price: 550 },
    { id: 161, name: "Khoya Khajoor", description: "Traditional drink", price: 550 },
    { id: 162, name: "Strawberry Cheese Cake", description: "Shake", price: 500 },
    { id: 163, name: "Cookies & Cream Shake", description: "Oreo shake", price: 500 },
    { id: 164, name: "Apple Lemonade", description: "Refreshing drink", price: 400 },
    { id: 165, name: "Mint Margarita", description: "Mint cooler", price: 350 },
    { id: 166, name: "Lemonade", description: "Fresh lemonade", price: 300 },
    { id: 167, name: "Iced Tea (Peach)", description: "Chilled peach tea", price: 210 },
    { id: 168, name: "Iced Tea (Green Apple)", description: "Chilled apple tea", price: 210 },
    { id: 169, name: "Mineral Water", description: "500ml / 1L", price: 160 },
    { id: 170, name: "Coke/Sprite/Diet", description: "Soft drinks", price: 150 },
    { id: 171, name: "Fresh Juice", description: "Seasonal", price: 150 },
  ],
  hotBeverages: [
    { name: "Cappuccino", description: "Hot / Iced", price: 450 },
    { name: "Latte Coffee", description: "Creamy latte", price: 450 },
    { name: "Mocha Latte", description: "Chocolate coffee", price: 450 },
    { name: "Mocha Chino", description: "Italian style", price: 450 },
    { name: "Americano", description: "Black coffee", price: 350 },
    { name: "Espresso Shot", description: "Single / Double", price: 350 },
    { name: "Doodh Patti", description: "Pakistani chai", price: 230, popular: true },
    { name: "Karak Tea", description: "Strong tea", price: 210 },
    { name: "Green Tea / Kahwa", description: "Healthy green tea", price: 140 },
  ],
} as const satisfies Record<string, MenuItem[]>

export const categories: MenuCategory[] = [
  { id: 'arabic', name: 'Arabic Corner', icon: Flame, data: menuData.arabicCorner as unknown as MenuItem[] },
  { id: 'karahi', name: 'Karahi & Handi', icon: UtensilsCrossed, data: menuData.karahiHandi as unknown as MenuItem[] },
  { id: 'naan', name: 'Naan & Roti', icon: ChefHat, data: menuData.naanRoti as unknown as MenuItem[] },
  { id: 'desserts', name: 'Desserts', icon: Heart, data: menuData.desserts as unknown as MenuItem[] },
  { id: 'cold', name: 'Cold Beverages', icon: Star, data: menuData.coldBeverages as unknown as MenuItem[] },
  { id: 'hot', name: 'Hot Beverages', icon: Star, data: menuData.hotBeverages as unknown as MenuItem[] },
]

export const featuredDishes = [
  { image: "/bbq.png", alt: "BBQ Platter", badge: "Signature", title: "BBQ Platter", subtitle: "Perfect for sharing" },
  { image: "/karahi.png", alt: "Karahi", badge: "Popular", title: "Mutton Karahi", subtitle: "Traditional recipe" },
  { image: "/biryani.png", alt: "Biryani", badge: "Chef\u2019s Special", title: "Mutton Mandi", subtitle: "Arabic specialty" },
]

export const features = [
  {
    icon: ChefHat,
    title: "Authentic Recipes",
    description: "Traditional Pakistani recipes passed down through generations, prepared with authentic techniques and the finest ingredients."
  },
  {
    icon: Flame,
    title: "Live BBQ",
    description: "Watch our skilled chefs prepare your favorite BBQ items on live charcoal, ensuring the perfect smoky flavor in every bite."
  },
  {
    icon: Heart,
    title: "Fresh Ingredients",
    description: "We use only the freshest halal meats and locally sourced vegetables to create dishes that are both delicious and wholesome."
  },
  {
    icon: Star,
    title: "Premium Quality",
    description: "From our signature biryanis to our hand-crafted kebabs, every dish is prepared with attention to detail and quality."
  }
]
