
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { useToast } from "@/components/ui/use-toast";
import { 
  Form
} from "@/components/ui/form";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import { MultipleBidEntries } from "@/components/supplier/MultipleBidEntries";
import { BidFormHeader } from "@/components/supplier/bid-form/BidFormHeader";
import { BidFormContent } from "@/components/supplier/bid-form/BidFormContent";
import { BidFormFooter } from "@/components/supplier/bid-form/BidFormFooter";
import { BidEntry, BidFormValues, SupplierData, bidFormSchema } from "@/types/supplier";

// Mock supplier data - would come from an API in a real app
const supplierData: SupplierData[] = [
  {
    id: "1",
    supplier: "Transportes Brasil Ltda",
    country: "Brasil",
    local: "São Paulo",
    boarding: "GRU",
    address: "Av. Paulista, 1000",
    incoterm: "FOB",
    currency: "BRL",
    destination: "Miami"
  },
  {
    id: "2",
    supplier: "Global Logistics Inc",
    country: "EUA",
    local: "Nova York",
    boarding: "JFK",
    address: "5th Avenue, 500",
    incoterm: "CIF",
    currency: "USD",
    destination: "São Paulo"
  },
];

export default function BidForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedSupplier, setSelectedSupplier] = useState<SupplierData | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // State for managing multiple bid entries
  const [bidEntries, setBidEntries] = useState<BidEntry[]>([
    {
      id: uuidv4(),
      supplier: "",
      label: "Rota 1",
      formData: {} as BidFormValues,
    }
  ]);
  const [currentEntryId, setCurrentEntryId] = useState<string>(bidEntries[0].id);

  // Initialize form with default values
  const form = useForm<BidFormValues>({
    resolver: zodResolver(bidFormSchema),
    defaultValues: {
      // GENERAL
      supplier: "",
      country: "",
      local: "",
      incoterm: "",
      originAirport: "",
      destination: "",
      currency: "",
      departureFrequency: "",
      departureDays: "",
      transitTimeInland: "",
      transitTimeFreight: "",
      transitTimeDTA: "",
      totalTransitTime: "",
      freeTime: "",
      
      // INTERNATIONAL FREIGHT
      currency2: "",
      minimum: "",
      fuelPerKg: "",
      weight0To45: "",
      weight46To100: "",
      weight101To300: "",
      weight301To500: "",
      weight501To1000: "",
      weightAbove1000: "",
      
      // INLAND CHARGES
      currency3: "",
      minimum2: "",
      weight0To45_2: "",
      weight46To100_2: "",
      weight101To300_2: "",
      weight301To500_2: "",
      weight501To1000_2: "",
      weightAbove1000_2: "",
      
      // ORIGIN CHARGES
      currency4: "",
      airportTransferKg: "",
      airportTransferMin: "",
      handlingPerAWB: "",
      exportSecurityKg: "",
      exportSecurityMin: "",
      awbFeePerAWB: "",
      xRayPerKg: "",
      xRayMin: "",
      scfPerAWB: "",
      scfPerWR: "",
      ensAmsFeePerAWB: "",
      terminalHandlingKg: "",
      assemblyFeePerMR: "",
      inAndOutPerKgWeek: "",
      inAndOutMin: "",
      
      // DESTINATION CHARGES
      destinationHandlingPerAWB: "",
      admFeePerAWB: "",
      collectFeePerAWBPercent: "",
      collectFeeMin: "",
      remotionPerKg: "",
      remotionMin: "",
      adValorem: "",
      
      // ADDITIONAL
      additionalCosts: "",
      comments: "",
    }
  });

  // Load form data when changing between entries
  useEffect(() => {
    const currentEntry = bidEntries.find(entry => entry.id === currentEntryId);
    if (currentEntry && Object.keys(currentEntry.formData).length > 0) {
      // Reset form with current entry data
      form.reset(currentEntry.formData);
      
      // Set selected supplier if exists
      if (currentEntry.supplier) {
        const supplier = supplierData.find(s => s.supplier === currentEntry.supplier);
        setSelectedSupplier(supplier || null);
      } else {
        setSelectedSupplier(null);
      }
    } else {
      // Reset to defaults if no data
      form.reset();
      setSelectedSupplier(null);
    }
  }, [currentEntryId, bidEntries, form]);

  // Save form data when form values change
  const saveFormData = (formData: BidFormValues) => {
    setBidEntries(prevEntries => 
      prevEntries.map(entry => 
        entry.id === currentEntryId 
          ? { 
              ...entry, 
              formData,
              supplier: formData.supplier,
              label: formData.supplier 
                ? `${formData.supplier} → ${formData.destination}` 
                : `Rota ${bidEntries.findIndex(e => e.id === currentEntryId) + 1}`
            } 
          : entry
      )
    );
  };

  // Watch form changes to save intermediate state
  useEffect(() => {
    const subscription = form.watch((value) => {
      if (Object.keys(value).length > 0 && value.supplier) {
        saveFormData(value as BidFormValues);
      }
    });
    
    return () => subscription.unsubscribe();
  }, [form, currentEntryId]);

  // Update form when supplier changes
  useEffect(() => {
    if (selectedSupplier) {
      form.setValue("country", selectedSupplier.country);
      form.setValue("local", selectedSupplier.local);
      form.setValue("incoterm", selectedSupplier.incoterm);
      form.setValue("originAirport", selectedSupplier.boarding);
      form.setValue("destination", selectedSupplier.destination);
      form.setValue("currency", selectedSupplier.currency);
      
      // Set the same currency for all sections for convenience
      form.setValue("currency2", selectedSupplier.currency);
      form.setValue("currency3", selectedSupplier.currency);
      form.setValue("currency4", selectedSupplier.currency);
      
      // Update the bid entry
      const updatedFormData = form.getValues();
      saveFormData(updatedFormData);
    }
  }, [selectedSupplier, form]);

  const handleSupplierChange = (value: string) => {
    const supplier = supplierData.find(s => s.supplier === value);
    form.setValue("supplier", value);
    setSelectedSupplier(supplier || null);
  };

  const addBidEntry = () => {
    const newId = uuidv4();
    setBidEntries(prev => [
      ...prev, 
      {
        id: newId,
        supplier: "",
        label: `Rota ${prev.length + 1}`,
        formData: {} as BidFormValues
      }
    ]);
    setCurrentEntryId(newId);
    form.reset();
    setSelectedSupplier(null);
    
    toast({
      title: "Nova rota adicionada",
      description: "Preencha os dados para esta rota.",
    });
  };

  const removeBidEntry = (id: string) => {
    setBidEntries(prev => {
      const filtered = prev.filter(entry => entry.id !== id);
      
      // If we're removing the current entry, switch to the first remaining entry
      if (id === currentEntryId && filtered.length > 0) {
        setCurrentEntryId(filtered[0].id);
        form.reset(filtered[0].formData);
        const supplier = supplierData.find(s => s.supplier === filtered[0].supplier);
        setSelectedSupplier(supplier || null);
      }
      
      return filtered;
    });
    
    toast({
      title: "Rota removida",
      description: "A rota foi removida da proposta.",
    });
  };

  const selectBidEntry = (id: string) => {
    // Save current form data before switching
    const currentValues = form.getValues();
    
    // Only update if we have values to save
    if (Object.keys(currentValues).length > 0 && currentValues.supplier) {
      saveFormData(currentValues as BidFormValues);
    }
    
    // Switch to the selected entry
    setCurrentEntryId(id);
  };

  const onSubmit = (data: BidFormValues) => {
    // First save the current form data
    saveFormData(data);
    
    // Check if all entries have supplier data
    const hasIncompleteEntries = bidEntries.some(entry => 
      !entry.formData.supplier || Object.keys(entry.formData).length === 0
    );
    
    if (hasIncompleteEntries) {
      toast({
        title: "Dados incompletos",
        description: "Preencha todas as rotas antes de enviar a proposta.",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Proposta enviada com sucesso",
        description: `Sua proposta para a concorrência ${id} foi enviada com ${bidEntries.length} rota(s).`,
      });
      
      setIsSubmitting(false);
      navigate("/supplier/dashboard");
    }, 1500);
    
    console.log("Form entries:", bidEntries);
  };

  const handleSaveDraft = () => {
    // Save current form data
    const currentValues = form.getValues();
    if (Object.keys(currentValues).length > 0 && currentValues.supplier) {
      saveFormData(currentValues as BidFormValues);
    }
    
    setIsSaving(true);
    
    // Simulate saving draft
    setTimeout(() => {
      toast({
        title: "Rascunho salvo",
        description: `Seus dados foram salvos como rascunho com ${bidEntries.length} rota(s).`,
      });
      
      setIsSaving(false);
    }, 1000);
  };

  return (
    <Layout>
      <BidFormHeader 
        bidId={id || ""} 
        onBack={() => navigate(-1)} 
      />

      {/* Multiple entries component */}
      <MultipleBidEntries
        currentEntry={currentEntryId}
        entries={bidEntries}
        onAddEntry={addBidEntry}
        onRemoveEntry={removeBidEntry}
        onSelectEntry={selectBidEntry}
      />

      <Card>
        <CardHeader>
          <CardTitle>Preencha sua proposta</CardTitle>
          <CardDescription>
            Complete todos os campos abaixo para enviar sua proposta de frete.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <BidFormContent
                control={form.control}
                selectedSupplier={selectedSupplier}
                supplierData={supplierData}
                onSupplierChange={handleSupplierChange}
              />
            </form>
          </Form>
        </CardContent>
        <CardFooter>
          <BidFormFooter
            isSaving={isSaving}
            isSubmitting={isSubmitting}
            onSaveDraft={handleSaveDraft}
            onSubmit={form.handleSubmit(onSubmit)}
          />
        </CardFooter>
      </Card>
    </Layout>
  );
}
