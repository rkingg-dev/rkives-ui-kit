import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, ShoppingCart } from "lucide-react"

interface ProductCardData {
  name: string
  price: string
  originalPrice?: string
  rating: number
  reviews: number
  badge?: string
}

const colors = [
  "bg-gradient-to-br from-neutral-800 to-neutral-900",
  "bg-gradient-to-br from-zinc-800 to-zinc-900",
  "bg-gradient-to-br from-stone-800 to-stone-900",
  "bg-gradient-to-br from-slate-800 to-slate-900",
]

const placeholders = [
  "● ● ●",
  "◆ ◆ ◆",
  "■ ■ ■",
  "▲ ▲ ▲",
]

function getStyle(name: string) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = ((hash << 5) - hash) + name.charCodeAt(i)
  return {
    bg: colors[Math.abs(hash) % colors.length],
    pattern: placeholders[Math.abs(hash) % placeholders.length],
  }
}

function ProductCardInner({ data }: { data: ProductCardData }) {
  const style = getStyle(data.name)
  return (
    <Card className="group flex flex-col overflow-hidden">
      <div className={cn("flex items-center justify-center bg-gradient-to-br", style.bg)}>
        <div className="flex h-36 w-full items-center justify-center">
          {data.badge && (
            <div className="absolute left-4 top-4">
              <Badge variant="secondary" className="border-border bg-background/80 text-[11px] backdrop-blur-sm">
                {data.badge}
              </Badge>
            </div>
          )}
          <span className="select-none text-3xl tracking-[0.3em] text-white/10">{style.pattern}</span>
        </div>
      </div>
      <CardContent className="flex flex-1 flex-col p-4">
        <h3 className="mb-2 text-sm font-medium">{data.name}</h3>
        <div className="mb-3 flex items-center gap-2 text-[13px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-accent text-accent" />
            {data.rating.toFixed(1)}
          </span>
          <span>({data.reviews})</span>
        </div>
        <div className="mb-3 flex items-center gap-2">
          <span className="text-base font-semibold">{data.price}</span>
          {data.originalPrice && (
            <span className="text-[13px] text-muted-foreground line-through">{data.originalPrice}</span>
          )}
        </div>
        <Button size="sm" className="mt-auto w-full">
          <ShoppingCart className="mr-1.5 h-3.5 w-3.5" />
          Add to cart
        </Button>
      </CardContent>
    </Card>
  )
}

interface ProductCardsProps extends React.HTMLAttributes<HTMLDivElement> {
  products: ProductCardData[]
}

const ProductCards = React.forwardRef<HTMLDivElement, ProductCardsProps>(
  ({ className, products, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("grid gap-4 sm:grid-cols-3", className)} {...props}>
        {products.map((product) => (
          <ProductCardInner key={product.name} data={product} />
        ))}
      </div>
    )
  }
)
ProductCards.displayName = "ProductCards"

export { ProductCards }
export type { ProductCardData }
