import type { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { MenuItem } from '@/data/menu'

interface SimpleMenuCardProps {
  icon: LucideIcon
  title: string
  items: MenuItem[]
  showPopularBadge?: boolean
}

export function SimpleMenuCard({ icon: Icon, title, items, showPopularBadge = false }: SimpleMenuCardProps) {
  return (
    <Card className="border-border/50">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Icon className="w-5 h-5 text-primary" />
          <h3 className="font-serif text-xl font-bold">{title}</h3>
        </div>
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-2">
                <span className="text-foreground">{item.name}</span>
                {showPopularBadge && item.popular && (
                  <Badge variant="secondary" className="text-xs">Popular</Badge>
                )}
              </div>
              <span className="text-primary font-semibold">Rs. {item.price}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
