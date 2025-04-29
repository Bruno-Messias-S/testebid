
import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Plus, Upload, Download, Database } from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import * as XLSX from 'xlsx';
import { Origin } from "@/types/origin";
import { OriginDialog } from "@/components/origins/OriginDialog";
import { DeleteDialog } from "@/components/origins/DeleteDialog";
import { OriginsTable } from "@/components/origins/OriginsTable";

// Initial dummy data
const initialOrigins: Origin[] = [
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

export default function Suppliers() {
  const [origins, setOrigins] = useState<Origin[]>(initialOrigins);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [currentOrigin, setCurrentOrigin] = useState<Origin | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSubmit = (data: Origin) => {
    if (currentOrigin?.id) {
      // Update existing origin
      setOrigins(prevOrigins => 
        prevOrigins.map(o => o.id === currentOrigin.id ? { ...data, id: currentOrigin.id } : o)
      );
      
      toast({
        title: "Origem atualizada",
        description: `${data.supplier} foi atualizada com sucesso.`,
      });
    } else {
      // Add new origin
      const newOrigin = {
        ...data,
        id: Math.random().toString(36).substring(2, 9),
      };
      
      setOrigins(prevOrigins => [...prevOrigins, newOrigin]);
      
      toast({
        title: "Origem adicionada",
        description: `${data.supplier} foi adicionada com sucesso.`,
      });
    }
    
    handleCloseDialog();
  };

  const handleDelete = (origin: Origin) => {
    setCurrentOrigin(origin);
    setIsDeleteDialogOpen(true);
  };

  const handleEdit = (origin: Origin) => {
    setCurrentOrigin(origin);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setCurrentOrigin(null);
  };

  const confirmDelete = () => {
    if (currentOrigin?.id) {
      setOrigins(prevOrigins => 
        prevOrigins.filter(o => o.id !== currentOrigin.id)
      );
      
      toast({
        title: "Origem removida",
        description: `${currentOrigin.supplier} foi removida com sucesso.`,
      });
      
      setIsDeleteDialogOpen(false);
      setCurrentOrigin(null);
    }
  };

  const downloadTemplate = () => {
    const template = [
      {
        supplier: "Nome do Fornecedor",
        country: "País",
        local: "Local",
        boarding: "Embarque",
        address: "Endereço",
        incoterm: "Incoterm",
        currency: "Moeda",
        destination: "Destino"
      }
    ];
    
    const worksheet = XLSX.utils.json_to_sheet(template);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Origens");
    XLSX.writeFile(workbook, "template-origens.xlsx");
    
    toast({
      title: "Template baixado",
      description: "O template para importação de origens foi baixado com sucesso.",
    });
  };

  const exportOrigins = () => {
    const worksheet = XLSX.utils.json_to_sheet(origins.map(o => ({
      supplier: o.supplier,
      country: o.country,
      local: o.local,
      boarding: o.boarding,
      address: o.address,
      incoterm: o.incoterm,
      currency: o.currency,
      destination: o.destination
    })));
    
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Origens");
    XLSX.writeFile(workbook, "origens.xlsx");
    
    toast({
      title: "Exportação concluída",
      description: "As origens foram exportadas com sucesso.",
    });
  };

  return (
    <Layout>
      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="text-2xl">Gerenciar Origens</CardTitle>
              <CardDescription>
                Cadastre e gerencie as origens
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
              <Button 
                variant="outline"
                onClick={downloadTemplate}
              >
                <Download className="h-4 w-4 mr-2" />
                Template
              </Button>
              <Button 
                variant="outline"
                onClick={exportOrigins}
              >
                <Database className="h-4 w-4 mr-2" />
                Exportar
              </Button>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Nova Origem
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {uploadError && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Erro na importação</AlertTitle>
              <AlertDescription>
                {uploadError}
              </AlertDescription>
            </Alert>
          )}
          <OriginsTable 
            data={origins}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </CardContent>
      </Card>

      <OriginDialog
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
        currentOrigin={currentOrigin}
      />

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDelete}
        originName={currentOrigin?.supplier || ""}
      />
    </Layout>
  );
}
