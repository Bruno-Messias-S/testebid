
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

interface BidFormHeaderProps {
  bidId: string;
  onBack: () => void;
}

export function BidFormHeader({ bidId, onBack }: BidFormHeaderProps) {
  return (
    <div className="flex items-center mb-6">
      <Button
        variant="outline"
        size="sm"
        onClick={onBack}
        className="mr-4"
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Voltar
      </Button>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Formulário de Bidding</h1>
        <p className="text-muted-foreground">
          Concorrência: {bidId}
        </p>
      </div>
    </div>
  );
}
