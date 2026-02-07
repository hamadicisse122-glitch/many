import { MapPin, Clock, Phone } from "lucide-react";

export function Footer() {
  const whatsappNumber = "+223 75 25 59 25";

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">M</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">MANI-FOOD</h3>
                <p className="text-sm text-background/70">Fast Food Bamako</p>
              </div>
            </div>
            <p className="text-background/80 text-lg italic">
              "Rapide, bon et abordable"
            </p>
          </div>

          {/* Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg mb-4">Informations</h4>
            <div className="flex items-center gap-3 text-background/80">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Mali – Bamako (BKO)</span>
            </div>
            <div className="flex items-center gap-3 text-background/80">
              <Clock className="w-5 h-5 text-primary" />
              <span>Lundi - Samedi: 08h00 - 00h00</span>
            </div>
            <div className="flex items-center gap-3 text-background/80">
              <Phone className="w-5 h-5 text-primary" />
              <span>{whatsappNumber}</span>
            </div>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Commander</h4>
            <p className="text-background/80 mb-4">
              Passez votre commande directement sur WhatsApp pour une livraison rapide !
            </p>
            <a
              href={`https://wa.me/${whatsappNumber.replace(/\s/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn inline-flex"
            >
              <Phone className="w-5 h-5" />
              Commander maintenant
            </a>
          </div>
        </div>

        <div className="border-t border-background/20 mt-10 pt-6 text-center text-background/60 text-sm">
          <p>© {new Date().getFullYear()} MANI-FOOD. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
