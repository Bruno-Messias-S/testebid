
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Bell, 
  Clock, 
  FileText, 
  CheckSquare 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function SupplierDashboard() {
  // Mock data
  const pendingBids = 2;
  const completedBids = 3;
  
  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard do Fornecedor</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Concorrências Pendentes
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingBids}</div>
            <p className="text-xs text-muted-foreground">
              Aguardando sua resposta
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Propostas Enviadas
            </CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedBids}</div>
            <p className="text-xs text-muted-foreground">
              Propostas já submetidas
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Notificações
            </CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              Novas notificações
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 mt-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Concorrências Pendentes</CardTitle>
            <CardDescription>
              Concorrências que aguardam sua proposta
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Mock data for pending bids */}
            <div className="space-y-4">
              {[
                { id: "BID-2023-001", title: "Frete Aéreo Europa", date: "10/04/2023" },
                { id: "BID-2023-002", title: "Frete Ásia-Pacífico", date: "15/04/2023" },
              ].map((bid) => (
                <div key={bid.id} className="flex items-center justify-between border-b pb-2">
                  <div>
                    <p className="font-medium">{bid.title}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span className="mr-2">{bid.id}</span>
                      <span>Data limite: {bid.date}</span>
                    </div>
                  </div>
                  <Button size="sm" asChild>
                    <Link to={`/supplier/bids/${bid.id}`}>
                      <FileText className="mr-2 h-4 w-4" />
                      Preencher
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Propostas Enviadas</CardTitle>
            <CardDescription>
              Concorrências em que você já participou
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { id: "BID-2022-010", title: "Frete Marítimo", date: "10/12/2022", status: "Concluído" },
                { id: "BID-2022-008", title: "Frete Doméstico", date: "05/11/2022", status: "Concluído" },
                { id: "BID-2022-007", title: "Frete Internacional", date: "15/10/2022", status: "Concluído" },
              ].map((bid) => (
                <div key={bid.id} className="flex items-center justify-between border-b pb-2">
                  <div>
                    <p className="font-medium">{bid.title}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span className="mr-2">{bid.id}</span>
                      <span>Enviado em: {bid.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-success/10 text-success hover:bg-success/20">
                      {bid.status}
                    </span>
                    <Button size="sm" variant="outline" asChild>
                      <Link to={`/supplier/bids/${bid.id}/view`}>
                        Ver
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Notificações</CardTitle>
          <CardDescription>
            Atualizações recentes e notificações
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { title: "Nova concorrência disponível", description: "Você foi convidado para uma nova concorrência: Frete Ásia-Pacífico", time: "2 horas atrás" },
              { title: "Lembrete de prazo", description: "O prazo para envio da proposta 'Frete Aéreo Europa' vence em 2 dias", time: "1 dia atrás" },
            ].map((notification, i) => (
              <div key={i} className="flex items-start space-x-4 border-b pb-3">
                <div className="rounded-full bg-primary/10 p-2">
                  <Bell className="h-4 w-4 text-primary" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium">{notification.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {notification.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {notification.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </Layout>
  );
}
