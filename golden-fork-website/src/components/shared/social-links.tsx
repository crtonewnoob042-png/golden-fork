import { Facebook, Instagram, Twitter } from 'lucide-react'
import { Button } from '@/components/ui/button'

const socialIcons = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Twitter, label: 'Twitter' },
]

interface SocialLinksProps {
  variant: 'outline' | 'ghost'
  className?: string
}

export function SocialLinks({ variant, className }: SocialLinksProps) {
  return (
    <div className={`flex gap-4 ${className ?? ''}`}>
      {socialIcons.map(({ icon: Icon, label }) => (
        <Button
          key={label}
          variant={variant}
          size="icon"
          className={
            variant === 'outline'
              ? "rounded-full border-border/50 hover:bg-primary hover:text-secondary"
              : "text-cream/50 hover:text-primary"
          }
        >
          <Icon className="w-5 h-5" />
        </Button>
      ))}
    </div>
  )
}
