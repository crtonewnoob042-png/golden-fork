import Image from 'next/image'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface FeaturedDishCardProps {
  image: string
  alt: string
  badge: string
  title: string
  subtitle: string
}

export function FeaturedDishCard({ image, alt, badge, title, subtitle }: FeaturedDishCardProps) {
  return (
    <Card className="card-hover overflow-hidden group">
      <div className="relative h-64">
        <Image
          src={image}
          alt={alt}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <Badge className="bg-primary text-secondary mb-2">{badge}</Badge>
          <h3 className="font-serif text-2xl font-bold text-cream">{title}</h3>
          <p className="text-cream/80 text-sm">{subtitle}</p>
        </div>
      </div>
    </Card>
  )
}
