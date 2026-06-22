'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  Star, 
  ChefHat,
} from 'lucide-react'
import {
  SectionHeader,
  FeaturedDishCard,
  ContactInfoCard,
  SocialLinks,
  BrandLogo,
  IconFeature,
  SimpleMenuCard,
} from '@/components/shared'
import { menuData, categories, featuredDishes, features } from '@/data/menu'
import { NAV_ITEMS, STATS, ABOUT_HIGHLIGHTS } from '@/data/constants'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('arabic')
  const [selectedCategory, setSelectedCategory] = useState(categories[0])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <BrandLogo />

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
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
              {NAV_ITEMS.map((item) => (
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
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold golden-text">{stat.value}</p>
                <p className="text-cream/60 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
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
          <SectionHeader
            badge="Why Choose Us"
            title="The Golden Fork Experience"
            subtitle="Discover what makes us Lahore&apos;s favorite destination for authentic Pakistani cuisine"
          />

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
          <SectionHeader
            badge="Our Menu"
            title="Discover Our Specialties"
            subtitle="From sizzling BBQ to aromatic biryanis, explore our carefully curated menu featuring the best of Pakistani cuisine"
          />

          {/* Featured Dishes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {featuredDishes.map((dish) => (
              <FeaturedDishCard key={dish.title} {...dish} />
            ))}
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
            <SimpleMenuCard
              icon={ChefHat}
              title="Lawazmaat (Sides)"
              items={menuData.lawazmaat as unknown as import('@/data/menu').MenuItem[]}
            />
            <SimpleMenuCard
              icon={Star}
              title="Hot Beverages"
              items={menuData.hotBeverages as unknown as import('@/data/menu').MenuItem[]}
              showPopularBadge
            />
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
                {ABOUT_HIGHLIGHTS.map((highlight) => (
                  <IconFeature key={highlight.title} icon={highlight.icon} title={highlight.title} subtitle={highlight.subtitle} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-secondary/5 pattern-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Get in Touch"
            title="Visit Us Today"
            subtitle="We&apos;d love to serve you. Reserve your table or drop by for an unforgettable dining experience."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <ContactInfoCard icon={MapPin} title="Location">
                <p className="text-muted-foreground">
                  C9P4+X7B, Service Road Saroba Garden<br />
                  Main Road, Housing Society<br />
                  <span className="text-primary font-medium">Venus Housing Scheme</span><br />
                  Lahore, Pakistan
                </p>
              </ContactInfoCard>

              <ContactInfoCard icon={Clock} title="Opening Hours">
                <div className="space-y-1 text-muted-foreground">
                  <p>Open Daily</p>
                  <p className="text-primary font-semibold text-lg">12:00 PM - 1:30 AM</p>
                  <p className="text-sm mt-2">Services: Dine-in • Takeout • Delivery</p>
                </div>
              </ContactInfoCard>

              <ContactInfoCard icon={Phone} title="Contact">
                <div className="space-y-1 text-muted-foreground">
                  <p>Phone: <span className="text-foreground font-medium">+92 326 5111055</span></p>
                  <p>Website: <span className="text-primary">goldenfork.pk</span></p>
                </div>
              </ContactInfoCard>

              <SocialLinks variant="outline" />
            </div>

            {/* Reservation Form */}
            <Card className="border-border/50">
              <CardContent className="p-8">
                <h3 className="font-serif text-2xl font-bold mb-6">Make a Reservation</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Name</label>
                      <Input placeholder="Your name" className="border-border/50" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Phone</label>
                      <Input placeholder="Phone number" className="border-border/50" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Date</label>
                      <Input type="date" className="border-border/50" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Time</label>
                      <Input type="time" className="border-border/50" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Number of Guests</label>
                    <Input type="number" placeholder="How many guests?" min="1" className="border-border/50" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Special Requests</label>
                    <Textarea 
                      placeholder="Any special requests or dietary requirements?" 
                      className="border-border/50 min-h-[100px]"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-secondary font-semibold py-6"
                  >
                    Reserve Table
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
              <div className="mb-4">
                <BrandLogo size="lg" showSubtitle={false} />
              </div>
              <p className="text-cream/60 text-sm">Authentic Pakistani Cuisine</p>
              <p className="text-cream/70 max-w-md leading-relaxed mt-2">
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
              &copy; 2024 Golden Fork. All rights reserved.
            </p>
            <SocialLinks variant="ghost" />
          </div>
        </div>
      </footer>
    </div>
  )
}
