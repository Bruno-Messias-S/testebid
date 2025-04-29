
import { useState, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Copy, 
  CheckSquare,
  Upload,
  Download,
  Database,
  AlertCircle
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { ColumnDef } from "@tanstack/react-table";
import { v4 as uuidv4 } from 'uuid';
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import * as XLSX from 'xlsx';

// User schema
const userSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Nome completo é obrigatório"),
  email: z.string().email("Email inválido"),
  company: z.string().min(2, "Empresa é obrigatória"),
  role: z.enum(["admin", "competitor"], {
    required_error: "Tipo de usuário é obrigatório",
  }),
  status: z.enum(["active", "inactive"], {
    required_error: "Status é obrigatório",
  }),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
});

type User = z.infer<typeof userSchema>;

// Initial dummy data
const initialUsers: User[] = [
  {
    id: "1",
    name: "Admin Principal",
    email: "admin@exemplo.com",
    company: "Nossa Empresa",
    role: "admin",
    status: "active",
    password: "admin123"
  },
  {
    id: "2",
    name: "João Silva",
    email: "joao@transportesbrasil.com.br",
    company: "Transportes Brasil Ltda",
    role: "competitor",
    status: "active",
    password: "senha123"
  },
  {
    id: "3",
    name: "Maria Santos",
    email: "maria@globallogistics.com",
    company: "Global Logistics Inc",
    role: "competitor",
    status: "active",
    password: "senha456"
  },
];

export default function Users() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [copiedUser, setCopiedUser] = useState<string | null>(null);
  const [uploadPreview, setUploadPreview] = useState<User[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const form = useForm<User>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      role: "competitor",
      status: "active",
      password: ""
    }
  });

  const handleEdit = (user: User) => {
    setCurrentUser(user);
    form.reset(user);
    setIsDialogOpen(true);
  };

  const handleDelete = (user: User) => {
    setCurrentUser(user);
    setIsDeleteDialogOpen(true);
  };

  const copyCredentials = (user: User) => {
    const credentials = `Login: ${user.email}\nSenha: ${user.password}`;
    navigator.clipboard.writeText(credentials);
    
    setCopiedUser(user.id);
    setTimeout(() => setCopiedUser(null), 2000);
    
    toast({
      title: "Credenciais copiadas",
      description: `As credenciais de ${user.name} foram copiadas para a área de transferência.`,
    });
  };

  const confirmDelete = () => {
    if (currentUser?.id) {
      setUsers(prevUsers => 
        prevUsers.filter(u => u.id !== currentUser.id)
      );
      
      toast({
        title: "Usuário removido",
        description: `${currentUser.name} foi removido com sucesso.`,
      });
      
      setIsDeleteDialogOpen(false);
      setCurrentUser(null);
    }
  };

  const onSubmit = (data: User) => {
    if (currentUser?.id) {
      // Update existing user
      setUsers(prevUsers => 
        prevUsers.map(u => u.id === currentUser.id ? { ...data, id: currentUser.id } : u)
      );
      
      toast({
        title: "Usuário atualizado",
        description: `${data.name} foi atualizado com sucesso.`,
      });
    } else {
      // Add new user
      const newUser = {
        ...data,
        id: uuidv4(),
      };
      
      setUsers(prevUsers => [...prevUsers, newUser]);
      
      toast({
        title: "Usuário adicionado",
        description: `${data.name} foi adicionado com sucesso.`,
      });
    }
    
    form.reset();
    setIsDialogOpen(false);
    setCurrentUser(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    setUploadPreview([]);
    
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = event.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json<any>(worksheet);

        // Validate and transform data
        const parsedUsers: User[] = [];
        const errors: string[] = [];

        json.forEach((row: any, index: number) => {
          try {
            // Map field names with some flexibility
            const roleValue = (row.role || row.Role || row["Tipo de Usuário"] || "competitor").toLowerCase();
            const statusValue = (row.status || row.Status || "active").toLowerCase();
            
            // Normalize role and status values
            let role: "admin" | "competitor" = "competitor";
            if (roleValue === "admin" || roleValue === "administrador") {
              role = "admin";
            }
            
            let status: "active" | "inactive" = "active";
            if (statusValue === "inactive" || statusValue === "inativo") {
              status = "inactive";
            }
            
            const user = userSchema.parse({
              name: row.name || row.Name || row.Nome || "",
              email: row.email || row.Email || "",
              company: row.company || row.Company || row.Empresa || "",
              role,
              status,
              password: row.password || row.Password || row.Senha || generatePassword()
            });
            
            parsedUsers.push({
              ...user,
              id: uuidv4()
            });
          } catch (error) {
            errors.push(`Linha ${index + 1}: ${(error as Error).message}`);
          }
        });

        if (errors.length > 0) {
          setUploadError(`Erros encontrados:\n${errors.join('\n')}`);
        } else if (parsedUsers.length === 0) {
          setUploadError("Nenhum usuário válido encontrado no arquivo.");
        } else {
          setUploadPreview(parsedUsers);
          setIsUploadDialogOpen(true);
        }
      } catch (error) {
        setUploadError(`Erro ao processar o arquivo: ${(error as Error).message}`);
      }
    };
    
    reader.onerror = () => {
      setUploadError("Erro ao ler o arquivo.");
    };
    
    reader.readAsBinaryString(file);
  };

  const confirmUpload = () => {
    if (uploadPreview.length > 0) {
      setUsers(prev => [...prev, ...uploadPreview]);
      
      toast({
        title: "Usuários importados",
        description: `${uploadPreview.length} usuários foram importados com sucesso.`,
      });
      
      setIsUploadDialogOpen(false);
      setUploadPreview([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const downloadTemplate = () => {
    const template = [
      {
        name: "Nome Completo",
        email: "email@exemplo.com",
        company: "Nome da Empresa",
        role: "competitor", // ou "admin"
        status: "active", // ou "inactive"
        password: "senha123"
      }
    ];
    
    const worksheet = XLSX.utils.json_to_sheet(template);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Usuários");
    XLSX.writeFile(workbook, "template-usuarios.xlsx");
    
    toast({
      title: "Template baixado",
      description: "O template para importação de usuários foi baixado com sucesso.",
    });
  };

  const exportUsers = () => {
    const worksheet = XLSX.utils.json_to_sheet(users.map(u => ({
      name: u.name,
      email: u.email,
      company: u.company,
      role: u.role,
      status: u.status,
      password: u.password
    })));
    
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Usuários");
    XLSX.writeFile(workbook, "usuarios.xlsx");
    
    toast({
      title: "Exportação concluída",
      description: "Os usuários foram exportados com sucesso.",
    });
  };

  // Generate a random password
  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let password = "";
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  // Table columns
  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "name",
      header: "Nome",
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "company",
      header: "Empresa",
    },
    {
      accessorKey: "role",
      header: "Tipo",
      cell: ({ row }) => {
        const role = row.getValue("role") as string;
        return role === "admin" ? "Administrador" : "Concorrente";
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        return (
          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}>
            {status === "active" ? "Ativo" : "Inativo"}
          </div>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const user = row.original;
        const isCopied = copiedUser === user.id;
        
        return (
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => copyCredentials(user)}
              className={isCopied ? "bg-green-100" : ""}
            >
              {isCopied ? <CheckSquare className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => handleEdit(user)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => handleDelete(user)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <Layout>
      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="text-2xl">Gerenciar Usuários</CardTitle>
              <CardDescription>
                Gerencie usuários do sistema e concorrentes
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
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-4 w-4 mr-2" />
                Importar
              </Button>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileUpload}
              />
              <Button 
                variant="outline"
                onClick={exportUsers}
              >
                <Database className="h-4 w-4 mr-2" />
                Exportar
              </Button>
              <Button 
                onClick={() => {
                  form.reset({
                    name: "",
                    email: "",
                    company: "",
                    role: "competitor",
                    status: "active",
                    password: generatePassword()
                  });
                  setCurrentUser(null);
                  setIsDialogOpen(true);
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Novo Usuário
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
          <DataTable 
            columns={columns} 
            data={users} 
            searchKey="name"
            searchPlaceholder="Buscar usuários..."
          />
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {currentUser ? "Editar Usuário" : "Adicionar Usuário"}
            </DialogTitle>
            <DialogDescription>
              Preencha os detalhes do usuário no formulário abaixo
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome Completo</FormLabel>
                    <FormControl>
                      <Input placeholder="Nome Completo" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="email@exemplo.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Empresa</FormLabel>
                    <FormControl>
                      <Input placeholder="Nome da Empresa" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Usuário</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o tipo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="admin">Administrador</SelectItem>
                          <SelectItem value="competitor">Concorrente</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="active">Ativo</SelectItem>
                          <SelectItem value="inactive">Inativo</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl>
                      <Input type="text" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit">
                  {currentUser ? "Salvar Alterações" : "Adicionar Usuário"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir o usuário {currentUser?.name}?
              Esta ação não poderá ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Preview Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent className="sm:max-w-[900px]">
          <DialogHeader>
            <DialogTitle>Confirmar Importação</DialogTitle>
            <DialogDescription>
              Revise os usuários que serão importados
            </DialogDescription>
          </DialogHeader>
          <div className="max-h-[400px] overflow-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-background">
                <tr className="border-b">
                  <th className="p-2 text-left">Nome</th>
                  <th className="p-2 text-left">Email</th>
                  <th className="p-2 text-left">Empresa</th>
                  <th className="p-2 text-left">Tipo</th>
                  <th className="p-2 text-left">Status</th>
                  <th className="p-2 text-left">Senha</th>
                </tr>
              </thead>
              <tbody>
                {uploadPreview.map((user, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-2">{user.name}</td>
                    <td className="p-2">{user.email}</td>
                    <td className="p-2">{user.company}</td>
                    <td className="p-2">{user.role === "admin" ? "Administrador" : "Concorrente"}</td>
                    <td className="p-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}>
                        {user.status === "active" ? "Ativo" : "Inativo"}
                      </span>
                    </td>
                    <td className="p-2">{user.password}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmUpload}>
              Importar {uploadPreview.length} Usuários
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
