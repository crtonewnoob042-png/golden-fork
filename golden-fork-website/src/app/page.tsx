'use client'

import { useState, type FormEvent } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  Star, 
  Flame, 
  UtensilsCrossed,
  ChefHat,
  Heart,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react'

interface MenuItem {
  id?: number
  name: string
  description: string
  price: number
  popular?: boolean
  special?: boolean
  vegetarian?: boolean
}

// Menu Data based on the uploaded image
const menuData: Record<string, MenuItem[]> = {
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
}

const categories = [
  { id: 'arabic', name: 'Arabic Corner', icon: Flame, data: menuData.arabicCorner },
  { id: 'karahi', name: 'Karahi & Handi', icon: UtensilsCrossed, data: menuData.karahiHandi },
  { id: 'naan', name: 'Naan & Roti', icon: ChefHat, data: menuData.naanRoti },
  { id: 'desserts', name: 'Desserts', icon: Heart, data: menuData.desserts },
  { id: 'cold', name: 'Cold Beverages', icon: Star, data: menuData.coldBeverages },
  { id: 'hot', name: 'Hot Beverages', icon: Star, data: menuData.hotBeverages },
]

const features = [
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

interface ReservationForm {
  name: string
  phone: string
  date: string
  time: string
  guests: string
  specialRequests: string
}

const initialFormState: ReservationForm = {
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: '',
  specialRequests: '',
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('arabic')
  const [selectedCategory, setSelectedCategory] = useState(categories[0])
  const [formData, setFormData] = useState<ReservationForm>(initialFormState)
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ReservationForm, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof ReservationForm, string>> = {}

    if (!formData.name.trim()) {
      errors.name = 'Name is required'
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required'
    } else if (!/^\+?[\d\s-]{7,15}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number'
    }
    if (!formData.date) {
      errors.date = 'Date is required'
    } else {
      const selected = new Date(formData.date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selected < today) {
        errors.date = 'Date cannot be in the past'
      }
    }
    if (!formData.time) {
      errors.time = 'Time is required'
    }
    if (!formData.guests) {
      errors.guests = 'Number of guests is required'
    } else if (Number(formData.guests) < 1) {
      errors.guests = 'Must have at least 1 guest'
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleReservationSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateForm()) {
      toast({
        title: 'Validation Error',
        description: 'Please fix the highlighted fields before submitting.',
        variant: 'destructive',
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          date: formData.date,
          time: formData.time,
          guests: Number(formData.guests),
          specialRequests: formData.specialRequests.trim(),
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        throw new Error(
          errorData?.error ?? `Reservation failed (status ${response.status})`
        )
      }

      toast({
        title: 'Reservation Confirmed!',
        description: 'We look forward to welcoming you. You will receive a confirmation shortly.',
      })

      setFormData(initialFormState)
      setFormErrors({})
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred'
      toast({
        title: 'Reservation Failed',
        description: message + '. Please try again or call us directly.',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Image 
                src="/golden-fork-logo.png" 
                alt="Golden Fork Logo" 
                width={50} 
                height={50}
                className="rounded-full"
              />
              <div>
                <h1 className="font-serif text-xl md:text-2xl font-bold text-primary">Golden Fork</h1>
                <p className="text-xs text-cream/80 hidden sm:block">Authentic Pakistani Cuisine</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-cream/90 hover:text-primary transition-colors font-medium"
                >
                  {item}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-primary hover:bg-primary/90 text-secondary font-semibold"
              >
                Reserve Table
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-cream p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-secondary border-t border-cream/10">
            <div className="px-4 py-4 space-y-3">
              {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left text-cream/90 hover:text-primary transition-colors font-medium py-2"
                >
                  {item}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-primary hover:bg-primary/90 text-secondary font-semibold mt-4"
              >
                Reserve Table
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 z-0">
          <Image
            src="/interior.png"
            alt="Golden Fork Interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-primary/20 text-primary border-primary/30 mb-6 px-4 py-2">
            <Star className="w-4 h-4 mr-2" />
            Premium Pakistani Dining
          </Badge>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-tight">
            Experience the Taste of
            <span className="block golden-text">Authentic Pakistan</span>
          </h1>
          
          <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Welcome to Golden Fork, where traditional recipes meet contemporary elegance. 
            Savor the rich flavors of Pakistani cuisine crafted with passion and authenticity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => scrollToSection('menu')}
              className="bg-primary hover:bg-primary/90 text-secondary font-semibold px-8 py-6 text-lg"
            >
              Explore Our Menu
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="border-primary text-primary hover:bg-primary hover:text-secondary px-8 py-6 text-lg"
            >
              Book a Table
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold golden-text">15+</p>
              <p className="text-cream/60 text-sm mt-1">Years of Excellence</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold golden-text">100+</p>
              <p className="text-cream/60 text-sm mt-1">Menu Items</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold golden-text">50K+</p>
              <p className="text-cream/60 text-sm mt-1">Happy Customers</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-cream/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-primary rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background pattern-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-primary/10 text-primary mb-4">Why Choose Us</Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Golden Fork Experience
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover what makes us Lahore&apos;s favorite destination for authentic Pakistani cuisine
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="card-hover border-border/50 bg-card">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary mb-4">Our Menu</Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Discover Our Specialties
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From sizzling BBQ to aromatic biryanis, explore our carefully curated menu featuring the best of Pakistani cuisine
            </p>
          </div>

          {/* Featured Dishes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="card-hover overflow-hidden group">
              <div className="relative h-64">
                <Image
                  src="/bbq.png"
                  alt="BBQ Platter"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge className="bg-primary text-secondary mb-2">Signature</Badge>
                  <h3 className="font-serif text-2xl font-bold text-cream">BBQ Platter</h3>
                  <p className="text-cream/80 text-sm">Perfect for sharing</p>
                </div>
              </div>
            </Card>

            <Card className="card-hover overflow-hidden group">
              <div className="relative h-64">
                <Image
                  src="/karahi.png"
                  alt="Karahi"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge className="bg-primary text-secondary mb-2">Popular</Badge>
                  <h3 className="font-serif text-2xl font-bold text-cream">Mutton Karahi</h3>
                  <p className="text-cream/80 text-sm">Traditional recipe</p>
                </div>
              </div>
            </Card>

            <Card className="card-hover overflow-hidden group">
              <div className="relative h-64">
                <Image
                  src="/biryani.png"
                  alt="Biryani"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge className="bg-primary text-secondary mb-2">Chef&apos;s Special</Badge>
                  <h3 className="font-serif text-2xl font-bold text-cream">Mutton Mandi</h3>
                  <p className="text-cream/80 text-sm">Arabic specialty</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => {
                  setActiveCategory(category.id)
                  setSelectedCategory(category)
                }}
                className={activeCategory === category.id 
                  ? "bg-primary text-secondary hover:bg-primary/90" 
                  : "border-primary/30 text-primary hover:bg-primary/10"
                }
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name}
              </Button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="bg-card rounded-2xl border border-border/50 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
              <selectedCategory.icon className="w-6 h-6 text-primary" />
              <h3 className="font-serif text-2xl font-bold">{selectedCategory.name}</h3>
              <Badge variant="secondary" className="ml-auto">
                {selectedCategory.data.length} items
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
              {selectedCategory.data.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between p-4 rounded-lg hover:bg-muted/50 transition-colors border border-transparent hover:border-border/50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground">{item.name}</h4>
                      {item.popular && (
                        <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                          Popular
                        </Badge>
                      )}
                      {item.special && (
                        <Badge variant="secondary" className="text-xs bg-secondary text-cream">
                          Special
                        </Badge>
                      )}
                      {item.vegetarian && (
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                          Veg
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="font-bold text-primary text-lg">Rs. {item.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Menu Sections */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Lawazmaat */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <ChefHat className="w-5 h-5 text-primary" />
                  <h3 className="font-serif text-xl font-bold">Lawazmaat (Sides)</h3>
                </div>
                <div className="space-y-3">
                  {menuData.lawazmaat.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <span className="text-foreground">{item.name}</span>
                      <span className="text-primary font-semibold">Rs. {item.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Hot Beverages */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Star className="w-5 h-5 text-primary" />
                  <h3 className="font-serif text-xl font-bold">Hot Beverages</h3>
                </div>
                <div className="space-y-3">
                  {menuData.hotBeverages.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-foreground">{item.name}</span>
                        {item.popular && (
                          <Badge variant="secondary" className="text-xs">Popular</Badge>
                        )}
                      </div>
                      <span className="text-primary font-semibold">Rs. {item.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-48 rounded-xl overflow-hidden">
                  <Image
                    src="/naan.png"
                    alt="Fresh Naan"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-64 rounded-xl overflow-hidden">
                  <Image
                    src="/bbq.png"
                    alt="BBQ"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative h-64 rounded-xl overflow-hidden">
                  <Image
                    src="/interior.png"
                    alt="Restaurant Interior"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-48 rounded-xl overflow-hidden">
                  <Image
                    src="/karahi.png"
                    alt="Karahi"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <Badge className="bg-primary/10 text-primary mb-4">Our Story</Badge>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Legacy of Authentic Flavors
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Golden Fork was born from a passion to bring the authentic tastes of Pakistan to food lovers 
                  in Lahore. Our journey began over 15 years ago with a simple dream: to create a dining 
                  experience that celebrates the rich culinary heritage of our homeland.
                </p>
                <p>
                  Every dish at Golden Fork tells a story. Our recipes have been carefully preserved and 
                  passed down through generations, ensuring that each bite carries the essence of traditional 
                  Pakistani cooking. From the aromatic spices of our biryanis to the smoky perfection of our 
                  charcoal-grilled kebabs, we take pride in every creation that leaves our kitchen.
                </p>
                <p>
                  Our commitment to quality is unwavering. We source only the finest halal meats, the 
                  freshest vegetables, and the most aromatic spices to create dishes that are not just meals, 
                  but memories. Our chefs, trained in the art of Pakistani cuisine, bring decades of 
                  expertise to every plate they craft.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <ChefHat className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Expert Chefs</p>
                    <p className="text-sm text-muted-foreground">Master craftsmen of Pakistani cuisine</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Made with Love</p>
                    <p className="text-sm text-muted-foreground">Every dish crafted with passion</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-secondary/5 pattern-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary mb-4">Get in Touch</Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Visit Us Today
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We&apos;d love to serve you. Reserve your table or drop by for an unforgettable dining experience.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <Card className="border-border/50 card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Location</h3>
                      <p className="text-muted-foreground">
                        C9P4+X7B, Service Road Saroba Garden<br />
                        Main Road, Housing Society<br />
                        <span className="text-primary font-medium">Venus Housing Scheme</span><br />
                        Lahore, Pakistan
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Opening Hours</h3>
                      <div className="space-y-1 text-muted-foreground">
                        <p>Open Daily</p>
                        <p className="text-primary font-semibold text-lg">12:00 PM - 1:30 AM</p>
                        <p className="text-sm mt-2">Services: Dine-in • Takeout • Delivery</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Contact</h3>
                      <div className="space-y-1 text-muted-foreground">
                        <p>Phone: <span className="text-foreground font-medium">+92 326 5111055</span></p>
                        <p>Website: <span className="text-primary">goldenfork.pk</span></p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Links */}
              <div className="flex gap-4">
                <Button variant="outline" size="icon" className="rounded-full border-border/50 hover:bg-primary hover:text-secondary">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-border/50 hover:bg-primary hover:text-secondary">
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-border/50 hover:bg-primary hover:text-secondary">
                  <Twitter className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Reservation Form */}
            <Card className="border-border/50">
              <CardContent className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-6">Make a Reservation</h3>
                <form className="space-y-4" onSubmit={handleReservationSubmit} noValidate>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Name</label>
                      <Input
                        placeholder="Your name"
                        className={`border-border/50 ${formErrors.name ? 'border-red-500' : ''}`}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                      {formErrors.name && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Phone</label>
                      <Input
                        placeholder="Phone number"
                        className={`border-border/50 ${formErrors.phone ? 'border-red-500' : ''}`}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                      {formErrors.phone && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Date</label>
                      <Input
                        type="date"
                        className={`border-border/50 ${formErrors.date ? 'border-red-500' : ''}`}
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      />
                      {formErrors.date && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.date}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Time</label>
                      <Input
                        type="time"
                        className={`border-border/50 ${formErrors.time ? 'border-red-500' : ''}`}
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      />
                      {formErrors.time && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.time}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Number of Guests</label>
                    <Input
                      type="number"
                      placeholder="How many guests?"
                      min="1"
                      className={`border-border/50 ${formErrors.guests ? 'border-red-500' : ''}`}
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    />
                    {formErrors.guests && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.guests}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Special Requests</label>
                    <Textarea 
                      placeholder="Any special requests or dietary requirements?" 
                      className="border-border/50 min-h-[100px]"
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-secondary font-semibold py-6"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Reserve Table'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-cream py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Image 
                  src="/golden-fork-logo.png" 
                  alt="Golden Fork Logo" 
                  width={50} 
                  height={50}
                  className="rounded-full"
                />
                <div>
                  <h3 className="font-serif text-2xl font-bold text-primary">Golden Fork</h3>
                  <p className="text-cream/60 text-sm">Authentic Pakistani Cuisine</p>
                </div>
              </div>
              <p className="text-cream/70 max-w-md leading-relaxed">
                Experience the rich flavors of Pakistan at Golden Fork. From sizzling BBQ to aromatic 
                biryanis, we bring you the best of traditional Pakistani cuisine with a touch of elegance.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-cream/70">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-primary transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('menu')} className="hover:text-primary transition-colors">Menu</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-primary transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-primary transition-colors">Contact</button></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
              <ul className="space-y-2 text-cream/70">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  +92 326 5111055
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  goldenfork.pk
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary mt-1" />
                  Venus Housing Scheme, Lahore
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream/50 text-sm">
              © 2024 Golden Fork. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="text-cream/50 hover:text-primary">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-cream/50 hover:text-primary">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-cream/50 hover:text-primary">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
