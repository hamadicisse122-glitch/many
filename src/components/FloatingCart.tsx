import { ShoppingBag } from "lucide-react";

interface FloatingCartProps {
  itemCount: number;
  onClick: () => void;
}

export function FloatingCart({ itemCount, onClick }: FloatingCartProps) {
  if (itemCount === 0) return null;

  return (
    <button
      onClick={onClick}
      className="floating-cart w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-float hover:scale-110 transition-transform"
      aria-label="Voir le panier"
    >
      <ShoppingBag className="w-7 h-7" />
      <span className="cart-badge">{itemCount}</span>
    </button>
  );
}
