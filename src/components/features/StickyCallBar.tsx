import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function StickyCallBar() {
    const phone = config.dynamicContent.contact.phone;
    const whatsapp = "https://wa.me/527293391070"; // Direct number from blueprint

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-xl border-t border-white/10 p-4 pb-safe flex gap-4 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
            <Button
                className="flex-1 bg-green-600 hover:bg-green-700 text-white border-none shadow-lg shadow-green-900/20 font-bold uppercase tracking-wider text-xs"
                onClick={() => window.open(whatsapp, '_blank')}
            >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
            </Button>
            <Button
                className="flex-1 bg-primary hover:bg-accent text-black border-none shadow-lg shadow-primary/20 font-bold uppercase tracking-wider text-xs"
                onClick={() => window.location.href = `tel:${phone}`}
            >
                <Phone className="w-4 h-4 mr-2" />
                Llamar Ahora
            </Button>
        </div>
    );
}