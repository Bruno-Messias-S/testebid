
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
import { FileText, Clock, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

// Mock data
const bids = [
  { 
    id: "BID-2023-001", 
    title: "Frete Aéreo Europa", 
    deadline: "10/04/2023", 
    status: "pending",
    createdAt: "20/03/2023",
    daysLeft: 3
  },
  { 
    id: "BID-2023-002", 
    title: "Frete Ásia-Pacífico", 
    deadline: "15/04/2023", 
    status: "pending",
    createdAt: "25/03/2023",
    daysLeft: 8
  },
  { 
    id: "BID-2022-010", 
    title: "Frete Marítimo", 
    deadline: "10/12/2022", 
    status: "completed",
    createdAt: "15/11/2022",
    submittedAt: "05/12/2022"
  },
  { 
    id: "BID-2022-008", 
    title: "Frete Doméstico", 
    deadline: "05/11/2022", 
    status: "completed",
    createdAt: "10/10/2022",
    submittedAt: "01/11/2022"
  },
  { 
    id: "BID-2022-007", 
    title: "Frete Internacional", 
    deadline: "15/10/2022", 
    status: "completed",
    createdAt: "20/09/2022",
    submittedAt: "10/10/2022"
  },
];

export default function BidsList() {
  // Split bids into pending and completed
  const pendingBids = bids.filter(bid => bid.status === "pending");
  const completedBids = bids.filter(bid => bid.status === "completed");

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Concorrências</h1>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Concorrências Pendentes</CardTitle>
          <CardDescription>
            Concorrências que aguardam sua proposta
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pendingBids.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Título</TableHead>
                  <TableHead>Data Limite</TableHead>
                  <TableHead>Prazo Restante</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingBids.map((bid) => (
                  <TableRow key={bid.id}>
                    <TableCell className="font-medium">{bid.id}</TableCell>
                    <TableCell>{bid.title}</TableCell>
                    <TableCell>{bid.deadline}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                        <Clock className="h-3 w-3 mr-1" />
                        {bid.daysLeft} dias
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" asChild>
                        <Link to={`/supplier/bids/${bid.id}`}>
                          <FileText className="h-4 w-4 mr-2" />
                          Preencher
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              Não há concorrências pendentes no momento.
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Concorrências Concluídas</CardTitle>
          <CardDescription>
            Concorrências em que você já participou
          </CardDescription>
        </CardHeader>
        <CardContent>
          {completedBids.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Título</TableHead>
                  <TableHead>Data Limite</TableHead>
                  <TableHead>Data de Envio</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {completedBids.map((bid) => (
                  <TableRow key={bid.id}>
                    <TableCell className="font-medium">{bid.id}</TableCell>
                    <TableCell>{bid.title}</TableCell>
                    <TableCell>{bid.deadline}</TableCell>
                    <TableCell>{bid.submittedAt}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Enviado
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/supplier/bids/${bid.id}/view`}>
                          Ver
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              Não há concorrências concluídas para exibir.
            </div>
          )}
        </CardContent>
      </Card>
    </Layout>
  );
}
