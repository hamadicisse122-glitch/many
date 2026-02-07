import { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, Send } from "lucide-react";
import { CartItem, CustomerInfo } from "@/types/menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  totalPrice: number;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  totalPrice,
  onClearCart,
}: CartDrawerProps) {
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    firstName: "",
    lastName: "",
    phone: "",
    address: "Mali – Bamako (BKO)",
  });
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price);
  };

  const getItemTotal = (item: CartItem) => {
    const itemPrice = item.menuItem.price * item.quantity;
    const accompPrice = item.accompaniments.reduce(
      (sum, a) => sum + a.price * item.quantity,
      0
    );
    return itemPrice + accompPrice;
  };


  const generateWhatsAppMessage = () => {
    let message = `🍔 *NOUVELLE COMMANDE MANI-FOOD*\n\n`;
    message += `📋 *Détails de la commande:*\n`;
    message += `───────────────\n`;

    items.forEach((item, index) => {
      message += `${index + 1}. *${item.menuItem.name}* x${item.quantity}\n`;
      message += `   Prix: ${formatPrice(item.menuItem.price)} FCFA\n`;
      if (item.accompaniments.length > 0) {
        message += `   Accompagnements: ${item.accompaniments
          .map((a) => a.name)
          .join(", ")}\n`;
      }
      message += `   Sous-total: ${formatPrice(getItemTotal(item))} FCFA\n\n`;
    });

    message += `───────────────\n`;
    message += `💰 *TOTAL: ${formatPrice(totalPrice)} FCFA*\n\n`;

    message += `💵 *Paiement à la livraison*\n\n`;

    message += `👤 *Informations client:*\n`;
    message += `• Nom: ${customerInfo.lastName} ${customerInfo.firstName}\n`;
    message += `• Téléphone: ${customerInfo.phone}\n`;
    message += `• Adresse: ${customerInfo.address}\n\n`;

    message += `📍 *Livraison à:* ${customerInfo.address}\n\n`;
    message += `Merci pour votre commande! 🙏`;

    return encodeURIComponent(message);
  };

  const handleSubmitOrder = () => {
    if (!customerInfo.firstName || !customerInfo.lastName || !customerInfo.phone) {
      return;
    }

    const whatsappNumber = "+22375255925";
    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\s/g, "")}?text=${message}`;

    window.open(whatsappUrl, "_blank");
    onClearCart();
    setStep("cart");
    
    setCustomerInfo({
      firstName: "",
      lastName: "",
      phone: "",
      address: "Mali – Bamako (BKO)",
    });
    onClose();
  };

  const isFormValid =
    customerInfo.firstName && customerInfo.lastName && customerInfo.phone;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col">
        <SheetHeader className="border-b border-border pb-4">
          <SheetTitle className="flex items-center gap-2 text-xl">
            <ShoppingBag className="w-6 h-6 text-primary" />
            {step === "cart" ? "Votre Panier" : "Validation"}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 py-12">
            <ShoppingBag className="w-20 h-20 text-muted-foreground/30" />
            <p className="text-muted-foreground text-lg">Votre panier est vide</p>
            <button
              onClick={onClose}
              className="btn-primary"
            >
              Voir le menu
            </button>
          </div>
        ) : step === "cart" ? (
          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-muted/50 rounded-2xl p-4 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">
                        {item.menuItem.name}
                      </h4>
                      {item.accompaniments.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          + {item.accompaniments.map((a) => a.name).join(", ")}
                        </p>
                      )}
                      <p className="text-primary font-bold mt-1">
                        {formatPrice(getItemTotal(item))} FCFA
                      </p>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-2 text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, item.quantity - 1)
                      }
                      className="w-8 h-8 rounded-full border border-border hover:border-primary transition-colors flex items-center justify-center"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-semibold text-foreground w-8 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, item.quantity + 1)
                      }
                      className="w-8 h-8 rounded-full border border-border hover:border-primary transition-colors flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total and Checkout */}
            <div className="border-t border-border pt-4 space-y-4">
              <div className="flex items-center justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-primary">{formatPrice(totalPrice)} FCFA</span>
              </div>
              <button
                onClick={() => setStep("checkout")}
                className="btn-primary w-full text-lg"
              >
                Passer la commande
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Checkout Form */}
            <div className="flex-1 overflow-y-auto py-4 space-y-5">
              <div className="bg-muted/50 rounded-2xl p-4">
                <h4 className="font-semibold text-foreground mb-2">
                  Récapitulatif
                </h4>
                <div className="space-y-1 text-sm">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span className="text-muted-foreground">
                        {item.quantity}x {item.menuItem.name}
                      </span>
                      <span className="font-medium">
                        {formatPrice(getItemTotal(item))} FCFA
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-border mt-2 pt-2 flex justify-between font-bold">
                    <span>Total</span>
                    <span className="text-primary">{formatPrice(totalPrice)} FCFA</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">
                  Vos informations
                </h4>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nom *</Label>
                    <Input
                      id="lastName"
                      value={customerInfo.lastName}
                      onChange={(e) =>
                        setCustomerInfo((prev) => ({
                          ...prev,
                          lastName: e.target.value,
                        }))
                      }
                      placeholder="Votre nom"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Prénom *</Label>
                    <Input
                      id="firstName"
                      value={customerInfo.firstName}
                      onChange={(e) =>
                        setCustomerInfo((prev) => ({
                          ...prev,
                          firstName: e.target.value,
                        }))
                      }
                      placeholder="Votre prénom"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) =>
                      setCustomerInfo((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    placeholder="+223 XX XX XX XX"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Adresse de livraison</Label>
                  <Input
                    id="address"
                    value={customerInfo.address}
                    onChange={(e) =>
                      setCustomerInfo((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }))
                    }
                    placeholder="Quartier, rue..."
                  />
                </div>
              </div>

            </div>

            {/* Submit Button */}
            <div className="border-t border-border pt-4 space-y-3">
              <button
                onClick={() => setStep("cart")}
                className="w-full py-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                ← Retour au panier
              </button>
              <button
                onClick={handleSubmitOrder}
                disabled={!isFormValid}
                className={`whatsapp-btn w-full justify-center text-lg ${
                  !isFormValid ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                <Send className="w-5 h-5" />
                Envoyer sur WhatsApp
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
