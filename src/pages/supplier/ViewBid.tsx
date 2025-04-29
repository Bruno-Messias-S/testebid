
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, FileCheck, Printer } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface BidData {
  id: string;
  title: string;
  date: string;
  status: string;
  fields: { [key: string]: string | number };
}

// Mock data for completed bids
const MOCK_BIDS: Record<string, BidData> = {
  "BID-2022-010": {
    id: "BID-2022-010",
    title: "Frete Marítimo",
    date: "10/12/2022",
    status: "Concluído",
    fields: {
      "SHIPPER": "Global Shipping Corp",
      "Country": "Brasil",
      "Local": "São Paulo",
      "Incoterm": "FOB",
      "Origin Airport": "GRU",
      "Destination": "Miami",
      "Currency": "USD",
      "Departure Frequency [Days per Week]": 5,
      // Additional fields would be added here in a real application
    }
  },
  "BID-2022-008": {
    id: "BID-2022-008",
    title: "Frete Doméstico",
    date: "05/11/2022",
    status: "Concluído",
    fields: {
      "SHIPPER": "Transportes Brasil",
      "Country": "Brasil",
      "Local": "Rio de Janeiro",
      "Incoterm": "CIF",
      "Origin Airport": "GIG",
      "Destination": "Belo Horizonte",
      "Currency": "BRL",
      "Departure Frequency [Days per Week]": 7,
      // Additional fields would be added here in a real application
    }
  },
  "BID-2022-007": {
    id: "BID-2022-007",
    title: "Frete Internacional",
    date: "15/10/2022",
    status: "Concluído",
    fields: {
      "SHIPPER": "International Logistics",
      "Country": "Brasil",
      "Local": "São Paulo",
      "Incoterm": "CIF",
      "Origin Airport": "GRU",
      "Destination": "London",
      "Currency": "EUR",
      "Departure Frequency [Days per Week]": 3,
      // Additional fields would be added here in a real application
    }
  }
};

export default function ViewBid() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [bid, setBid] = useState<BidData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch bid data
    setTimeout(() => {
      if (id && MOCK_BIDS[id]) {
        setBid(MOCK_BIDS[id]);
      } else {
        toast({
          title: "Erro",
          description: "Proposta não encontrada.",
          variant: "destructive"
        });
        navigate("/supplier/bids");
      }
      setLoading(false);
    }, 500);
  }, [id, navigate, toast]);

  const handlePrint = () => {
    toast({
      title: "Imprimir",
      description: "Funcionalidade de impressão em desenvolvimento.",
    });
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin h-8 w-8 border-4 border-primary rounded-full border-t-transparent mx-auto"></div>
            <p className="mt-4">Carregando detalhes da proposta...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!bid) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-64">
          <h2 className="text-2xl font-bold mb-4">Proposta não encontrada</h2>
          <Button onClick={() => navigate("/supplier/bids")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para a lista
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => navigate("/supplier/bids")}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Voltar
          </Button>
          <h1 className="text-3xl font-bold tracking-tight">{bid.title}</h1>
        </div>
        <Button onClick={handlePrint}>
          <Printer className="h-4 w-4 mr-2" /> Imprimir
        </Button>
      </div>

      <Card className="mb-6">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Detalhes da Proposta</CardTitle>
              <CardDescription>Proposta #{bid.id}</CardDescription>
            </div>
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-success/10 text-success hover:bg-success/20">
              <FileCheck className="h-3.5 w-3.5 mr-1" />
              {bid.status}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-1">ID da Proposta</h3>
              <p className="font-medium">{bid.id}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-1">Data de Envio</h3>
              <p className="font-medium">{bid.date}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-1">Status</h3>
              <p className="font-medium">{bid.status}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dados da Proposta</CardTitle>
          <CardDescription>
            Informações enviadas na proposta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(bid.fields).map(([key, value]) => (
              <div key={key} className="border-b pb-2">
                <h3 className="text-sm font-medium text-muted-foreground mb-1">{key}</h3>
                <p className="font-medium">{value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </Layout>
  );
}
