
import { Info } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { Control } from "react-hook-form";
import { BidFormValues } from "@/types/supplier";
import { GeneralSection } from "./GeneralSection";
import { InternationalFreightSection } from "./InternationalFreightSection";
import { InlandChargesSection } from "./InlandChargesSection";
import { OriginChargesSection } from "./OriginChargesSection";
import { DestinationChargesSection } from "./DestinationChargesSection";
import { AdditionalSection } from "./AdditionalSection";

interface BidFormContentProps {
  control: Control<BidFormValues>;
  selectedSupplier: any;
  supplierData: any[];
  onSupplierChange: (value: string) => void;
}

export function BidFormContent({ 
  control, 
  selectedSupplier, 
  supplierData, 
  onSupplierChange 
}: BidFormContentProps) {
  return (
    <>
      <Accordion type="single" collapsible defaultValue="general" className="w-full">
        <GeneralSection 
          control={control} 
          selectedSupplier={selectedSupplier} 
          supplierData={supplierData} 
          onSupplierChange={onSupplierChange} 
        />
        <InternationalFreightSection control={control} />
        <InlandChargesSection control={control} />
        <OriginChargesSection control={control} />
        <DestinationChargesSection control={control} />
        <AdditionalSection control={control} />
      </Accordion>

      <div className="flex flex-col space-y-2">
        <div className="flex items-center space-x-2 text-sm text-amber-600">
          <Info className="h-4 w-4" />
          <span>Todos os campos são obrigatórios, exceto os campos de Informações Adicionais.</span>
        </div>
      </div>
    </>
  );
}
