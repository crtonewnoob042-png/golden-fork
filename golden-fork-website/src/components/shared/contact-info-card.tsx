import type { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface ContactInfoCardProps {
  icon: LucideIcon
  title: string
  children: React.ReactNode
}

export function ContactInfoCard({ icon: Icon, title, children }: ContactInfoCardProps) {
  return (
    <Card className="border-border/50 card-hover">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">{title}</h3>
            {children}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
