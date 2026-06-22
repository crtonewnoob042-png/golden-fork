import { Badge } from '@/components/ui/badge'

interface SectionHeaderProps {
  badge: string
  title: string
  subtitle: string
}

export function SectionHeader({ badge, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="text-center mb-12">
      <Badge className="bg-primary/10 text-primary mb-4">{badge}</Badge>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
        {title}
      </h2>
      <p className="text-muted-foreground max-w-2xl mx-auto">
        {subtitle}
      </p>
    </div>
  )
}
