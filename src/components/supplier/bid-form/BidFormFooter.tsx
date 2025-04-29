
import { Button } from "@/components/ui/button";
import { FileCheck, Save } from "lucide-react";

interface BidFormFooterProps {
  isSaving: boolean;
  isSubmitting: boolean;
  onSaveDraft: () => void;
  onSubmit: () => void;
}

export function BidFormFooter({ 
  isSaving, 
  isSubmitting, 
  onSaveDraft, 
  onSubmit 
}: BidFormFooterProps) {
  return (
    <div className="flex justify-between">
      <Button 
        variant="outline" 
        onClick={onSaveDraft}
        disabled={isSaving || isSubmitting}
      >
        {isSaving ? (
          "Salvando..."
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" />
            Salvar Rascunho
          </>
        )}
      </Button>
      
      <Button 
        onClick={onSubmit}
        disabled={isSaving || isSubmitting}
      >
        {isSubmitting ? (
          "Enviando..."
        ) : (
          <>
            <FileCheck className="mr-2 h-4 w-4" />
            Enviar Proposta
          </>
        )}
      </Button>
    </div>
  );
}
