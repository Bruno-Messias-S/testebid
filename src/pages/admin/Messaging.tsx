
import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Mail, Search, SendHorizontal } from "lucide-react";
import { EmailService } from "@/services/email-service";
import { DataTable } from "@/components/ui/data-table";
import { ColumnDef } from "@tanstack/react-table";

// Types
interface Competitor {
  id: string;
  name: string;
  email: string;
  bids: string[];
}

interface Message {
  id: string;
  competitorId: string;
  competitorName: string;
  subject: string;
  content: string;
  sentAt: Date;
}

// Mock data
const mockCompetitors: Competitor[] = [
  {
    id: "1",
    name: "Transportes Brasil Ltda",
    email: "contato@transportesbrasil.com.br",
    bids: ["BID-2023-001", "BID-2023-002"]
  },
  {
    id: "2",
    name: "Global Logistics Inc",
    email: "info@globallogistics.com",
    bids: ["BID-2023-001"]
  },
  {
    id: "3",
    name: "FastCargo S.A.",
    email: "comercial@fastcargo.com",
    bids: ["BID-2023-002", "BID-2023-003"]
  }
];

const mockMessages: Message[] = [
  {
    id: "msg1",
    competitorId: "1",
    competitorName: "Transportes Brasil Ltda",
    subject: "Informações adicionais para BID-2023-001",
    content: "Prezados, solicitamos detalhamento adicional dos custos de frete para volumes acima de 1000kg. Atenciosamente.",
    sentAt: new Date("2023-11-10T14:30:00")
  },
  {
    id: "msg2",
    competitorId: "2",
    competitorName: "Global Logistics Inc",
    subject: "Prazo estendido para BID-2023-001",
    content: "Dear partners, we are extending the deadline for BID-2023-001 by 5 more days. Please submit your proposals by the new date.",
    sentAt: new Date("2023-11-15T10:15:00")
  }
];

// Form schema
const messageFormSchema = z.object({
  subject: z.string().min(5, "Assunto deve ter pelo menos 5 caracteres"),
  content: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
});

export default function Messaging() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [competitors] = useState<Competitor[]>(mockCompetitors);
  const [selectedCompetitors, setSelectedCompetitors] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewSent, setViewSent] = useState(false);

  const form = useForm<z.infer<typeof messageFormSchema>>({
    resolver: zodResolver(messageFormSchema),
    defaultValues: {
      subject: "",
      content: ""
    }
  });

  const filteredCompetitors = competitors.filter(competitor => 
    competitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    competitor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectAll = () => {
    if (selectedCompetitors.length === filteredCompetitors.length) {
      setSelectedCompetitors([]);
    } else {
      setSelectedCompetitors(filteredCompetitors.map(c => c.id));
    }
  };

  const toggleCompetitor = (id: string) => {
    setSelectedCompetitors(prev => 
      prev.includes(id) 
        ? prev.filter(c => c !== id) 
        : [...prev, id]
    );
  };

  const onSubmit = async (data: z.infer<typeof messageFormSchema>) => {
    if (selectedCompetitors.length === 0) {
      toast({
        title: "Nenhum concorrente selecionado",
        description: "Selecione pelo menos um concorrente para enviar a mensagem.",
        variant: "destructive"
      });
      return;
    }

    // Send email to each selected competitor
    const sendPromises = selectedCompetitors.map(async (competitorId) => {
      const competitor = competitors.find(c => c.id === competitorId);
      if (!competitor) return false;

      const emailOptions = {
        to: competitor.email,
        subject: data.subject,
        body: data.content
      };

      return EmailService.sendEmail(emailOptions);
    });

    try {
      await Promise.all(sendPromises);

      // Create new message objects for each recipient
      const newMessages = selectedCompetitors.map(competitorId => {
        const competitor = competitors.find(c => c.id === competitorId)!;
        return {
          id: Math.random().toString(36).substring(2, 9),
          competitorId,
          competitorName: competitor.name,
          subject: data.subject,
          content: data.content,
          sentAt: new Date()
        };
      });

      // Add to messages state
      setMessages(prev => [...newMessages, ...prev]);

      // Reset form and selection
      form.reset();
      setSelectedCompetitors([]);

      toast({
        title: "Mensagem enviada",
        description: `Mensagem enviada com sucesso para ${selectedCompetitors.length} concorrente(s).`,
      });
    } catch (error) {
      toast({
        title: "Erro ao enviar mensagem",
        description: "Ocorreu um erro ao tentar enviar a mensagem.",
        variant: "destructive"
      });
    }
  };

  // Table columns for sent messages
  const columns: ColumnDef<Message>[] = [
    {
      accessorKey: "competitorName",
      header: "Concorrente",
    },
    {
      accessorKey: "subject",
      header: "Assunto",
    },
    {
      accessorKey: "content",
      header: "Conteúdo",
      cell: ({ row }) => {
        const content = row.original.content;
        // Truncate the content if it's too long
        return content.length > 50 ? content.substring(0, 50) + "..." : content;
      }
    },
    {
      accessorKey: "sentAt",
      header: "Data de Envio",
      cell: ({ row }) => {
        const date = row.original.sentAt;
        return date.toLocaleString('pt-BR');
      }
    },
  ];

  return (
    <Layout>
      <div className="flex flex-col gap-8">
        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-2xl">Mensagens para Concorrentes</CardTitle>
                <CardDescription>
                  Envie mensagens para os concorrentes das concorrências
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant={viewSent ? "outline" : "default"} 
                  onClick={() => setViewSent(false)}
                >
                  <SendHorizontal className="h-4 w-4 mr-2" />
                  Nova Mensagem
                </Button>
                <Button 
                  variant={viewSent ? "default" : "outline"} 
                  onClick={() => setViewSent(true)}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Mensagens Enviadas
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {viewSent ? (
              <DataTable 
                columns={columns} 
                data={messages} 
                searchKey="competitorName"
                searchPlaceholder="Buscar mensagens..."
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Competitor selection */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Selecionar Concorrentes</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <Checkbox 
                      id="select-all"
                      checked={selectedCompetitors.length === filteredCompetitors.length && filteredCompetitors.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                    <label htmlFor="select-all" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      Selecionar Todos
                    </label>
                  </div>
                  <div className="relative mb-4">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar concorrentes..."
                      className="pl-8"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="h-[350px] overflow-y-auto border rounded-md p-2">
                    {filteredCompetitors.length === 0 ? (
                      <p className="text-center py-4 text-muted-foreground">Nenhum concorrente encontrado</p>
                    ) : (
                      filteredCompetitors.map((competitor) => (
                        <div key={competitor.id} className="flex items-center space-x-2 p-2 hover:bg-accent">
                          <Checkbox 
                            id={`competitor-${competitor.id}`}
                            checked={selectedCompetitors.includes(competitor.id)}
                            onCheckedChange={() => toggleCompetitor(competitor.id)}
                          />
                          <div className="grid gap-0.5">
                            <label 
                              htmlFor={`competitor-${competitor.id}`} 
                              className="text-sm font-medium leading-none cursor-pointer"
                            >
                              {competitor.name}
                            </label>
                            <span className="text-xs text-muted-foreground">{competitor.email}</span>
                            <span className="text-xs text-muted-foreground">
                              Concorrências: {competitor.bids.join(", ")}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground mt-2">
                    {selectedCompetitors.length} concorrente(s) selecionado(s)
                  </div>
                </div>

                {/* Message form */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Escrever Mensagem</h3>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Assunto</FormLabel>
                            <FormControl>
                              <Input placeholder="Digite o assunto da mensagem" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="content"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Mensagem</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Digite sua mensagem para os concorrentes..." 
                                className="min-h-[200px]" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" disabled={selectedCompetitors.length === 0}>
                        <SendHorizontal className="h-4 w-4 mr-2" />
                        Enviar Mensagem
                      </Button>
                    </form>
                  </Form>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
