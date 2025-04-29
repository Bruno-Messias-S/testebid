
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { 
  ChevronLeft,
  Clock,
  Download,
  Eye,
  FileCheck,
  FileText,
  Mail,
  Send,
  Users,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

// Mock bid details
const mockBidDetails = {
  "BID-2023-001": {
    title: "Frete Aéreo Europa",
    description: "Concorrência para serviços de frete aéreo para a Europa",
    deadline: "2023-04-10",
    status: "active",
    createdAt: "2023-03-20",
    suppliers: [
      { id: "1", name: "Transportes Brasil Ltda", status: "submitted", submittedAt: "2023-03-25", email: "contato@transportesbrasil.com.br" },
      { id: "2", name: "Global Logistics Inc", status: "pending", submittedAt: null, email: "info@globallogistics.com" },
      { id: "3", name: "EuroTrans S.A.", status: "submitted", submittedAt: "2023-03-28", email: "contact@eurotrans.eu" },
      { id: "4", name: "Asia Pacific Shipping", status: "submitted", submittedAt: "2023-03-26", email: "info@asiapacificshipping.com" },
      { id: "5", name: "South America Cargo", status: "pending", submittedAt: null, email: "contato@southamericacargo.com" },
    ]
  },
  "BID-2023-002": {
    title: "Frete Ásia-Pacífico",
    description: "Concorrência para serviços de frete aéreo para a Ásia",
    deadline: "2023-04-15",
    status: "active",
    createdAt: "2023-03-25",
    suppliers: [
      { id: "1", name: "Transportes Brasil Ltda", status: "pending", submittedAt: null, email: "contato@transportesbrasil.com.br" },
      { id: "4", name: "Asia Pacific Shipping", status: "submitted", submittedAt: "2023-03-30", email: "info@asiapacificshipping.com" },
      { id: "5", name: "South America Cargo", status: "pending", submittedAt: null, email: "contato@southamericacargo.com" },
    ]
  },
  "BID-2023-003": {
    title: "Frete Doméstico",
    description: "Concorrência para serviços de frete doméstico",
    deadline: "2023-04-20",
    status: "active",
    createdAt: "2023-03-30",
    suppliers: [
      { id: "1", name: "Transportes Brasil Ltda", status: "submitted", submittedAt: "2023-04-01", email: "contato@transportesbrasil.com.br" },
      { id: "5", name: "South America Cargo", status: "submitted", submittedAt: "2023-04-02", email: "contato@southamericacargo.com" },
    ]
  },
};

// Message form schema
const messageFormSchema = z.object({
  subject: z.string().min(3, "Assunto precisa ter pelo menos 3 caracteres"),
  message: z.string().min(10, "Mensagem precisa ter pelo menos 10 caracteres")
});

export default function BidDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);
  const [showMessageForm, setShowMessageForm] = useState(false);
  const [selectedCompetitors, setSelectedCompetitors] = useState<string[]>([]);

  // Get bid details from mock data
  const bidDetails = id ? mockBidDetails[id as keyof typeof mockBidDetails] : null;

  // Form for messaging
  const form = useForm<z.infer<typeof messageFormSchema>>({
    resolver: zodResolver(messageFormSchema),
    defaultValues: {
      subject: "",
      message: ""
    }
  });

  if (!bidDetails) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[400px]">
          <h2 className="text-2xl font-bold">Concorrência não encontrada</h2>
          <p className="text-muted-foreground mb-4">
            A concorrência com o ID {id} não foi encontrada.
          </p>
          <Button onClick={() => navigate("/admin/dashboard")}>
            Voltar para o Dashboard
          </Button>
        </div>
      </Layout>
    );
  }

  const submittedCount = bidDetails.suppliers.filter(s => s.status === "submitted").length;
  const pendingCount = bidDetails.suppliers.filter(s => s.status === "pending").length;

  const handleSendReminder = () => {
    setIsSending(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Lembretes enviados",
        description: `Lembretes enviados com sucesso para ${pendingCount} concorrentes.`,
      });
      
      setIsSending(false);
    }, 1500);
  };

  const toggleCompetitor = (id: string) => {
    setSelectedCompetitors(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSendMessage = (data: z.infer<typeof messageFormSchema>) => {
    if (selectedCompetitors.length === 0) {
      toast({
        title: "Nenhum concorrente selecionado",
        description: "Selecione pelo menos um concorrente para enviar a mensagem.",
        variant: "destructive"
      });
      return;
    }

    setIsSending(true);

    // Get selected competitor names for the toast
    const selectedNames = bidDetails.suppliers
      .filter(s => selectedCompetitors.includes(s.id))
      .map(s => s.name);

    // Simulate API call to send messages
    setTimeout(() => {
      toast({
        title: "Mensagem enviada",
        description: `Mensagem enviada com sucesso para: ${selectedNames.join(', ')}`,
      });
      
      setIsSending(false);
      setShowMessageForm(false);
      setSelectedCompetitors([]);
      form.reset();
    }, 1500);
  };

  const handleView = (supplierId: string) => {
    // In a real app, this would navigate to a detailed view
    toast({
      title: "Visualizando proposta",
      description: `Visualizando proposta do concorrente: ${bidDetails.suppliers.find(s => s.id === supplierId)?.name}`,
    });
  };

  const handleDownload = (supplierId: string) => {
    // In a real app, this would trigger a file download
    toast({
      title: "Download iniciado",
      description: `Fazendo download da proposta do concorrente: ${bidDetails.suppliers.find(s => s.id === supplierId)?.name}`,
    });
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit' 
    };
    return new Date(dateString).toLocaleDateString('pt-BR', options);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "submitted":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <FileCheck className="h-3 w-3 mr-1" />
            Enviado
          </Badge>
        );
      case "pending":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
            <Clock className="h-3 w-3 mr-1" />
            Pendente
          </Badge>
        );
      default:
        return (
          <Badge variant="outline">
            {status}
          </Badge>
        );
    }
  };

  return (
    <Layout>
      <div className="flex items-center mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(-1)}
          className="mr-4"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Voltar
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">{bidDetails.title}</h1>
          <p className="text-muted-foreground">
            Concorrência: {id}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleSendReminder}
            disabled={pendingCount === 0 || isSending}
          >
            {isSending ? (
              "Enviando..."
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Enviar Lembrete ({pendingCount})
              </>
            )}
          </Button>
          <Button 
            variant={showMessageForm ? "default" : "outline"}
            onClick={() => setShowMessageForm(!showMessageForm)}
          >
            <Mail className="h-4 w-4 mr-2" />
            Mensagens
          </Button>
        </div>
      </div>

      {showMessageForm && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Enviar Mensagem aos Concorrentes</CardTitle>
            <CardDescription>
              Selecione os concorrentes e escreva sua mensagem personalizada
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium mb-2">Selecione os Concorrentes</h3>
                <div className="border rounded-md p-3 space-y-3 max-h-[300px] overflow-y-auto">
                  {bidDetails.suppliers.map((supplier) => (
                    <div key={supplier.id} className="flex items-center space-x-2">
                      <Checkbox 
                        id={supplier.id} 
                        checked={selectedCompetitors.includes(supplier.id)}
                        onCheckedChange={() => toggleCompetitor(supplier.id)}
                      />
                      <div>
                        <label 
                          htmlFor={supplier.id} 
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {supplier.name}
                        </label>
                        <p className="text-xs text-muted-foreground">{supplier.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {selectedCompetitors.length} concorrente(s) selecionado(s)
                </p>
              </div>

              <div>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleSendMessage)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Assunto</FormLabel>
                          <FormControl>
                            <Input placeholder="Informe o assunto da mensagem" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mensagem</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Digite sua mensagem para os concorrentes selecionados" 
                              className="min-h-[150px]" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex justify-end">
                      <Button type="submit" disabled={isSending || selectedCompetitors.length === 0}>
                        {isSending ? "Enviando..." : "Enviar Mensagem"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Detalhes da Concorrência</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-4">
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Descrição</dt>
                <dd className="mt-1">{bidDetails.description}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Data de Criação</dt>
                <dd className="mt-1">{formatDate(bidDetails.createdAt)}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Data Limite</dt>
                <dd className="mt-1">
                  <span className="font-medium">{formatDate(bidDetails.deadline)}</span>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Status</dt>
                <dd className="mt-1">
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    {bidDetails.status === "active" ? "Ativo" : "Rascunho"}
                  </Badge>
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Estatísticas</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-4">
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Total de Concorrentes</dt>
                <dd className="mt-1 flex items-center">
                  <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="text-2xl font-bold">{bidDetails.suppliers.length}</span>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Propostas Recebidas</dt>
                <dd className="mt-1 flex items-center">
                  <FileCheck className="h-4 w-4 mr-2 text-green-600" />
                  <span className="text-2xl font-bold text-green-600">{submittedCount}</span>
                  <span className="ml-2 text-sm text-muted-foreground">
                    ({Math.round((submittedCount / bidDetails.suppliers.length) * 100)}%)
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Pendentes</dt>
                <dd className="mt-1 flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-amber-600" />
                  <span className="text-2xl font-bold text-amber-600">{pendingCount}</span>
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Ações</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start">
              <Download className="h-4 w-4 mr-2" />
              Baixar Todas as Propostas
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Exportar Resumo
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Users className="h-4 w-4 mr-2" />
              Gerenciar Concorrentes
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Concorrentes</CardTitle>
          <CardDescription>
            Lista de todos os concorrentes convidados para esta concorrência
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Concorrente</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data de Envio</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bidDetails.suppliers.map((supplier) => (
                <TableRow key={supplier.id}>
                  <TableCell className="font-medium">
                    {supplier.name}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(supplier.status)}
                  </TableCell>
                  <TableCell>
                    {supplier.submittedAt ? formatDate(supplier.submittedAt) : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    {supplier.status === "submitted" ? (
                      <div className="flex justify-end space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleView(supplier.id)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Ver
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDownload(supplier.id)}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Baixar
                        </Button>
                      </div>
                    ) : (
                      <Button variant="outline" size="sm" disabled>
                        <Clock className="h-4 w-4 mr-1" />
                        Aguardando
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Layout>
  );
}
