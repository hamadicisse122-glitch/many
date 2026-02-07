import { useState } from "react";
import { X, Plus, Minus, Check } from "lucide-react";
import { MenuItem, Accompaniment } from "@/types/menu";
import { accompaniments } from "@/data/menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ItemModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    quantity: number,
    selectedAccompaniments: Accompaniment[]
  ) => void;
}

export function ItemModal({
  item,
  isOpen,
  onClose,
  onAddToCart,
}: ItemModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedAccompaniments, setSelectedAccompaniments] = useState<
    Accompaniment[]
  >([]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price);
  };

  const toggleAccompaniment = (accomp: Accompaniment) => {
    setSelectedAccompaniments((prev) => {
      const exists = prev.find((a) => a.id === accomp.id);
      if (exists) {
        return prev.filter((a) => a.id !== accomp.id);
      }
      return [...prev, accomp];
    });
  };

  const handleAddToCart = () => {
    if (item) {
      onAddToCart(item, quantity, selectedAccompaniments);
      setQuantity(1);
      setSelectedAccompaniments([]);
      onClose();
    }
  };

  const totalPrice = item
    ? item.price * quantity +
      selectedAccompaniments.reduce((sum, a) => sum + a.price * quantity, 0)
    : 0;

  if (!item) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto p-0">
        {/* Image */}
        <div className="relative h-48 md:h-56">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4 right-4">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-white">
                {item.name}
              </DialogTitle>
            </DialogHeader>
            <p className="text-white/80 text-sm">{item.description}</p>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Accompaniments */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">
              Accompagnements
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {accompaniments.map((accomp) => {
                const isSelected = selectedAccompaniments.some(
                  (a) => a.id === accomp.id
                );
                return (
                  <button
                    key={accomp.id}
                    onClick={() => toggleAccompaniment(accomp)}
                    className={`flex items-center justify-between p-3 rounded-xl border-2 transition-all duration-200 ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="text-sm font-medium text-foreground">
                      {accomp.name}
                    </span>
                    <div className="flex items-center gap-2">
                      {accomp.price > 0 && (
                        <span className="text-xs text-muted-foreground">
                          +{formatPrice(accomp.price)}
                        </span>
                      )}
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected
                            ? "border-primary bg-primary"
                            : "border-border"
                        }`}
                      >
                        {isSelected && (
                          <Check className="w-3 h-3 text-primary-foreground" />
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">Quantité</h4>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 rounded-full border-2 border-border hover:border-primary hover:bg-primary/5 transition-colors flex items-center justify-center"
                disabled={quantity <= 1}
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="text-2xl font-bold text-foreground w-12 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 rounded-full border-2 border-border hover:border-primary hover:bg-primary/5 transition-colors flex items-center justify-center"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button onClick={handleAddToCart} className="btn-primary w-full text-lg">
            Ajouter au panier – {formatPrice(totalPrice)} FCFA
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
