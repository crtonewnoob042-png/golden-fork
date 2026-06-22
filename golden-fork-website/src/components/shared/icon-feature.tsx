import type { LucideIcon } from 'lucide-react'

interface IconFeatureProps {
  icon: LucideIcon
  title: string
  subtitle: string
}

export function IconFeature({ icon: Icon, title, subtitle }: IconFeatureProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <p className="font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  )
}
