import type { LucideIcon } from 'lucide-react'
import { ChefHat, Heart } from 'lucide-react'

export const NAV_ITEMS = ['Home', 'Menu', 'About', 'Contact'] as const

export const STATS = [
  { value: "15+", label: "Years of Excellence" },
  { value: "100+", label: "Menu Items" },
  { value: "50K+", label: "Happy Customers" },
] as const

export interface AboutHighlight {
  icon: LucideIcon
  title: string
  subtitle: string
}

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  { icon: ChefHat, title: "Expert Chefs", subtitle: "Master craftsmen of Pakistani cuisine" },
  { icon: Heart, title: "Made with Love", subtitle: "Every dish crafted with passion" },
]

export const SOCIAL_LINKS = ['Facebook', 'Instagram', 'Twitter'] as const
