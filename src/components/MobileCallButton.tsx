import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWhatsAppLink } from "@/components/WhatsAppButton";

const MobileCallButton = () => {
  const whatsapp = useWhatsAppLink();
  return (
    <div className="fixed left-4 right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 md:hidden flex gap-2 max-w-sm mx-auto shadow-lg">
      <Button asChild className="flex-1 gap-2"><a href="tel:+34644206106"><Phone className="h-4 w-4" />Llamar</a></Button>
      <Button asChild variant="secondary" className="flex-1 gap-2"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" />WhatsApp</a></Button>
    </div>
  );
};

export default MobileCallButton;
