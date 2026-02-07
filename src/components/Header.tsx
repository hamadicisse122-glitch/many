import { Phone, MapPin, Clock } from "lucide-react";
import { useBusinessHours } from "@/hooks/useBusinessHours";

export function Header() {
  const { isOpen } = useBusinessHours();
  const whatsappNumber = "+22375255925";

  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Logo and Name */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">M</span>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-foreground">
                MANI-FOOD
              </h1>
              <p className="text-sm text-muted-foreground">Fast Food Bamako</p>
            </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Mali – Bamako (BKO)</span>
            </div>

            {/* Hours */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span>Lun-Sam: 08h00 - 00h00</span>
            </div>

            {/* Status Badge */}
            <div
              className={`status-badge ${
                isOpen ? "status-open" : "status-closed"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isOpen ? "bg-status-open" : "bg-status-closed"
                } animate-pulse`}
              />
              <span>{isOpen ? "Ouvert" : "Fermé"}</span>
            </div>

            {/* WhatsApp Button */}
            <a
              href={`https://wa.me/${whatsappNumber.replace(/\s/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn text-sm"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">Commander</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
