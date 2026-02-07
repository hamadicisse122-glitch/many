import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { ItemModal } from "@/components/ItemModal";
import { FloatingCart } from "@/components/FloatingCart";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { useCart } from "@/hooks/useCart";
import { MenuItem, Accompaniment } from "@/types/menu";
import heroImage from "@/assets/hero-food.jpg";

const Index = () => {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  const handleSelectItem = (item: MenuItem) => {
    setSelectedItem(item);
    setIsItemModalOpen(true);
  };

  const handleAddToCart = (
    item: MenuItem,
    quantity: number,
    accompaniments: Accompaniment[]
  ) => {
    addItem(item, quantity, accompaniments);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero heroImage={heroImage} />
        <MenuSection onSelectItem={handleSelectItem} />
      </main>
      <Footer />

      {/* Item Selection Modal */}
      <ItemModal
        item={selectedItem}
        isOpen={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* Floating Cart Button */}
      <FloatingCart
        itemCount={totalItems}
        onClick={() => setIsCartOpen(true)}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        totalPrice={totalPrice}
        onClearCart={clearCart}
      />
    </div>
  );
};

export default Index;
