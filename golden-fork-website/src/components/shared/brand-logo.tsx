import Image from 'next/image'

interface BrandLogoProps {
  size?: 'sm' | 'lg'
  showSubtitle?: boolean
}

export function BrandLogo({ size = 'sm', showSubtitle = true }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/golden-fork-logo.png"
        alt="Golden Fork Logo"
        width={50}
        height={50}
        className="rounded-full"
      />
      <div>
        <h3 className={`font-serif font-bold text-primary ${size === 'lg' ? 'text-2xl' : 'text-xl md:text-2xl'}`}>
          Golden Fork
        </h3>
        {showSubtitle && (
          <p className="text-xs text-cream/80 hidden sm:block">Authentic Pakistani Cuisine</p>
        )}
      </div>
    </div>
  )
}
