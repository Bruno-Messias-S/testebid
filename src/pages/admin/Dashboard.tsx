
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart, 
  BarChart2, 
  CheckSquare, 
  Clock, 
  FileText, 
  Users 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

// Mock data for dashboard
const activeProcesses = 3;
const totalSuppliers = 12;
const submittedBids = 8;
const pendingBids = 4;

export default function AdminDashboard() {
  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard do Administrador</h1>
        <Button asChild>
          <Link to="/admin/bids/create">
            <FileText className="mr-2 h-4 w-4" />
            Nova Concorrência
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Processos Ativos
            </CardTitle>
            <BarChart2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProcesses}</div>
            <p className="text-xs text-muted-foreground">
              Concorrências em andamento
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Fornecedores
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSuppliers}</div>
            <p className="text-xs text-muted-foreground">
              Fornecedores cadastrados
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
            <div className="text-2xl font-bold">{submittedBids}</div>
            <p className="text-xs text-muted-foreground">
              Propostas já recebidas
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Aguardando Resposta
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingBids}</div>
            <p className="text-xs text-muted-foreground">
              Fornecedores pendentes
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 mt-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Concorrências Ativas</CardTitle>
            <CardDescription>
              Lista das concorrências em andamento
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Mock data for active processes */}
            <div className="space-y-4">
              {[
                { id: "BID-2023-001", title: "Frete Aéreo Europa", date: "10/04/2023", submissions: "4/6" },
                { id: "BID-2023-002", title: "Frete Ásia-Pacífico", date: "15/04/2023", submissions: "2/4" },
                { id: "BID-2023-003", title: "Frete Doméstico", date: "20/04/2023", submissions: "2/2" },
              ].map((process) => (
                <div key={process.id} className="flex items-center justify-between border-b pb-2">
                  <div>
                    <p className="font-medium">{process.title}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span className="mr-2">{process.id}</span>
                      <span>Data limite: {process.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm font-medium">{process.submissions}</span>
                    <Button size="sm" variant="outline" asChild>
                      <Link to={`/admin/bids/${process.id}`}>
                        Detalhes
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Últimas Atividades</CardTitle>
            <CardDescription>
              Atividades recentes no sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "Proposta enviada", supplier: "Global Logistics Inc", time: "2 horas atrás", bidId: "BID-2023-002" },
                { action: "Fornecedor cadastrado", supplier: "Fast Shipping Co", time: "5 horas atrás", bidId: null },
                { action: "Concorrência criada", supplier: "Admin", time: "1 dia atrás", bidId: "BID-2023-003" },
                { action: "Proposta enviada", supplier: "Transportes Brasil Ltda", time: "1 dia atrás", bidId: "BID-2023-001" },
              ].map((activity, i) => (
                <div key={i} className="flex items-start space-x-4 border-b pb-2">
                  <div className="rounded-full bg-primary/10 p-2">
                    {activity.action.includes("Proposta") ? (
                      <FileText className="h-4 w-4 text-primary" />
                    ) : activity.action.includes("Fornecedor") ? (
                      <Users className="h-4 w-4 text-primary" />
                    ) : (
                      <BarChart className="h-4 w-4 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {activity.action}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {activity.supplier} {activity.bidId && `- ${activity.bidId}`}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
