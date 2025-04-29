import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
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
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  ChevronLeft, 
  Plus, 
  Save, 
  SendHorizonal, 
  Trash2,
  Edit,
  Settings
} from "lucide-react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import { BidService } from "@/services/bid-service";
import { Label } from "@/components/ui/label";

const createBidSchema = z.object({
  title: z.string().min(5, "O título precisa ter pelo menos 5 caracteres"),
  description: z.string().min(10, "A descrição precisa ter pelo menos 10 caracteres"),
  deadline: z.string().min(1, "A data limite é obrigatória"),
  status: z.string().min(1, "O status é obrigatório"),
});

type CreateBidValues = z.infer<typeof createBidSchema>;

interface CustomField {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'number' | 'textarea' | 'select';
  section: string;
  options?: string[];
  required: boolean;
}

const supplierData = [
  {
    id: "1",
    supplier: "Transportes Brasil Ltda",
    country: "Brasil",
    local: "São Paulo",
    selected: false,
  },
  {
    id: "2",
    supplier: "Global Logistics Inc",
    country: "EUA",
    local: "Nova York",
    selected: false,
  },
  {
    id: "3",
    supplier: "EuroTrans S.A.",
    country: "Alemanha",
    local: "Berlim",
    selected: false,
  },
  {
    id: "4",
    supplier: "Asia Pacific Shipping",
    country: "Singapura",
    local: "Singapura",
    selected: false,
  },
  {
    id: "5",
    supplier: "South America Cargo",
    country: "Chile",
    local: "Santiago",
    selected: false,
  },
];

const defaultSections = [
  "Informações Gerais",
  "Frete Internacional",
  "Encargos Terrestres",
  "Encargos de Origem",
  "Encargos de Destino",
  "Informações Adicionais"
];

export default function CreateBid() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [suppliers, setSuppliers] = useState(supplierData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [customFields, setCustomFields] = useState<CustomField[]>([]);
  const [newField, setNewField] = useState<Partial<CustomField>>({
    name: '',
    label: '',
    type: 'text',
    section: 'Informações Gerais',
    required: false
  });
  const [showFieldEditor, setShowFieldEditor] = useState(false);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [selectOptions, setSelectOptions] = useState('');

  const form = useForm<CreateBidValues>({
    resolver: zodResolver(createBidSchema),
    defaultValues: {
      title: "",
      description: "",
      deadline: "",
      status: "draft",
    },
  });

  const fieldEditorForm = useForm({
    defaultValues: {
      fieldName: '',
      fieldLabel: '',
      fieldType: 'text',
      fieldSection: 'Informações Gerais',
      fieldRequired: false,
      fieldOptions: ''
    }
  });

  const toggleSupplierSelection = (id: string) => {
    setSuppliers(suppliers.map(supplier => 
      supplier.id === id 
        ? { ...supplier, selected: !supplier.selected } 
        : supplier
    ));
  };

  const handleFieldChange = (key: string, value: any) => {
    setNewField(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const addCustomField = () => {
    if (!newField.name || !newField.label) {
      toast({
        title: "Erro",
        description: "Nome e rótulo são obrigatórios para criar um campo.",
        variant: "destructive",
      });
      return;
    }

    const fieldId = isEditing || `field_${Date.now()}`;
    const options = newField.type === 'select' && selectOptions 
      ? selectOptions.split(',').map(opt => opt.trim()) 
      : undefined;

    const updatedField: CustomField = {
      id: fieldId,
      name: newField.name || '',
      label: newField.label || '',
      type: newField.type as 'text' | 'number' | 'textarea' | 'select',
      section: newField.section || 'Informações Gerais',
      options,
      required: newField.required || false
    };

    if (isEditing) {
      setCustomFields(customFields.map(field => 
        field.id === isEditing ? updatedField : field
      ));
      setIsEditing(null);
    } else {
      setCustomFields([...customFields, updatedField]);
    }

    setNewField({
      name: '',
      label: '',
      type: 'text',
      section: 'Informações Gerais',
      required: false
    });
    setSelectOptions('');
    setShowFieldEditor(false);
  };

  const editField = (field: CustomField) => {
    setNewField({
      name: field.name,
      label: field.label,
      type: field.type,
      section: field.section,
      required: field.required
    });
    if (field.options) {
      setSelectOptions(field.options.join(', '));
    }
    setIsEditing(field.id);
    setShowFieldEditor(true);
  };

  const removeField = (id: string) => {
    setCustomFields(customFields.filter(field => field.id !== id));
  };

  const onSubmit = async (data: CreateBidValues) => {
    const selectedSuppliers = suppliers.filter(s => s.selected);
    
    if (selectedSuppliers.length === 0) {
      toast({
        title: "Erro",
        description: "Selecione pelo menos um fornecedor para a concorrência.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    const suppliersList = selectedSuppliers.map(s => ({
      id: s.id,
      name: s.supplier,
      email: `contact@${s.supplier.toLowerCase().replace(/\s/g, '')}.com`
    }));
    
    try {
      const bidData = {
        title: data.title,
        description: data.description,
        endDate: new Date(data.deadline),
        status: data.status as 'draft' | 'active',
        suppliers: suppliersList,
        customFields: customFields
      };
      
      await BidService.createBid(bidData);
      
      toast({
        title: "Concorrência criada",
        description: `A concorrência foi criada com sucesso.`,
      });
      
      navigate("/admin/dashboard");
    } catch (error) {
      console.error("Error creating bid:", error);
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao criar a concorrência.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const saveAsDraft = () => {
    form.setValue("status", "draft");
    form.handleSubmit(onSubmit)();
  };

  const publishBid = () => {
    form.setValue("status", "active");
    form.handleSubmit(onSubmit)();
  };

  const fieldsBySection = customFields.reduce((acc, field) => {
    if (!acc[field.section]) {
      acc[field.section] = [];
    }
    acc[field.section].push(field);
    return acc;
  }, {} as Record<string, CustomField[]>);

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
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Criar Nova Concorrência</h1>
          <p className="text-muted-foreground">
            Configure uma nova concorrência e convide fornecedores
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Detalhes da Concorrência</CardTitle>
            <CardDescription>
              Informações básicas sobre a concorrência
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Título</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex: Frete Aéreo Internacional 2023" {...field} />
                      </FormControl>
                      <FormDescription>
                        Um título claro e descritivo para a concorrência
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descrição</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Descreva os detalhes da concorrência" 
                          {...field} 
                        />
                      </FormControl>
                      <FormDescription>
                        Forneça detalhes importantes sobre o processo
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="deadline"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Data Limite</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormDescription>
                        Data limite para envio das propostas
                      </FormDescription>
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
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="draft">Rascunho</SelectItem>
                          <SelectItem value="active">Ativo</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Status inicial da concorrência
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Selecionar Fornecedores</CardTitle>
            <CardDescription>
              Escolha quais fornecedores participarão desta concorrência
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-md">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">Selecionar</TableHead>
                    <TableHead>Fornecedor</TableHead>
                    <TableHead>País</TableHead>
                    <TableHead>Local</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {suppliers.map((supplier) => (
                    <TableRow key={supplier.id}>
                      <TableCell>
                        <Checkbox
                          checked={supplier.selected}
                          onCheckedChange={() => toggleSupplierSelection(supplier.id)}
                        />
                      </TableCell>
                      <TableCell>{supplier.supplier}</TableCell>
                      <TableCell>{supplier.country}</TableCell>
                      <TableCell>{supplier.local}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-4 text-sm text-muted-foreground">
              {suppliers.filter(s => s.selected).length} fornecedores selecionados
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Campos do Formulário</CardTitle>
            <CardDescription>
              Gerencie os campos personalizados do formulário de concorrência
            </CardDescription>
          </div>
          <Button 
            onClick={() => setShowFieldEditor(!showFieldEditor)} 
            variant="outline"
          >
            <Plus className="mr-2 h-4 w-4" />
            Adicionar Campo
          </Button>
        </CardHeader>
        <CardContent>
          {showFieldEditor && (
            <Card className="mb-6 bg-muted/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{isEditing ? 'Editar Campo' : 'Novo Campo'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 mb-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="field-name">Nome do Campo</Label>
                      <Input 
                        id="field-name"
                        value={newField.name} 
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Ex: customFreightFee"
                      />
                    </div>
                    <div>
                      <Label htmlFor="field-label">Rótulo</Label>
                      <Input 
                        id="field-label"
                        value={newField.label} 
                        onChange={(e) => handleFieldChange('label', e.target.value)}
                        placeholder="Ex: Taxa de Frete Personalizada"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="field-type">Tipo</Label>
                      <Select 
                        value={newField.type} 
                        onValueChange={(value) => handleFieldChange('type', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Escolha o tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="text">Texto</SelectItem>
                          <SelectItem value="number">Número</SelectItem>
                          <SelectItem value="textarea">Área de Texto</SelectItem>
                          <SelectItem value="select">Seleção</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="field-section">Seção</Label>
                      <Select 
                        value={newField.section} 
                        onValueChange={(value) => handleFieldChange('section', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Escolha a seção" />
                        </SelectTrigger>
                        <SelectContent>
                          {defaultSections.map((section) => (
                            <SelectItem key={section} value={section}>{section}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  {newField.type === 'select' && (
                    <div>
                      <Label htmlFor="field-options">Opções (separadas por vírgula)</Label>
                      <Input 
                        id="field-options"
                        value={selectOptions} 
                        onChange={(e) => setSelectOptions(e.target.value)}
                        placeholder="Ex: Opção 1, Opção 2, Opção 3"
                      />
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="field-required"
                      checked={newField.required} 
                      onCheckedChange={(checked) => 
                        handleFieldChange('required', checked === true)
                      }
                    />
                    <Label htmlFor="field-required">Campo obrigatório</Label>
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => {
                    setShowFieldEditor(false);
                    setIsEditing(null);
                    setNewField({
                      name: '',
                      label: '',
                      type: 'text',
                      section: 'Informações Gerais',
                      required: false
                    });
                    setSelectOptions('');
                  }}>
                    Cancelar
                  </Button>
                  <Button onClick={addCustomField}>
                    {isEditing ? 'Atualizar' : 'Adicionar'} Campo
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {customFields.length > 0 ? (
            <>
              <h3 className="font-medium text-lg mb-3">Campos personalizados</h3>
              {Object.entries(fieldsBySection).map(([section, fields]) => (
                <div key={section} className="mb-6">
                  <h4 className="font-medium text-md mb-2">{section}</h4>
                  <div className="border rounded-md">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Nome</TableHead>
                          <TableHead>Rótulo</TableHead>
                          <TableHead>Tipo</TableHead>
                          <TableHead>Obrigatório</TableHead>
                          <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {fields.map((field) => (
                          <TableRow key={field.id}>
                            <TableCell>{field.name}</TableCell>
                            <TableCell>{field.label}</TableCell>
                            <TableCell>
                              {field.type === 'text' && 'Texto'}
                              {field.type === 'number' && 'Número'}
                              {field.type === 'textarea' && 'Área de Texto'}
                              {field.type === 'select' && 'Seleção'}
                            </TableCell>
                            <TableCell>{field.required ? 'Sim' : 'Não'}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => editField(field)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeField(field.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <div className="text-sm text-muted-foreground bg-muted/50 p-6 rounded-lg">
              <h3 className="font-medium text-lg mb-2">Campos Padrão</h3>
              <p className="mb-4">O formulário de bidding incluirá as seções padrão com seus campos:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Informações Gerais (14 campos)</li>
                <li>Frete Internacional (9 campos)</li>
                <li>Encargos Terrestres (8 campos)</li>
                <li>Encargos de Origem (16 campos)</li>
                <li>Encargos de Destino (7 campos)</li>
                <li>Informações Adicionais (2 campos)</li>
              </ul>
              <div className="mt-4 flex justify-center">
                <Button variant="outline" onClick={() => setShowFieldEditor(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar Campos Personalizados
                </Button>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={saveAsDraft}
            disabled={isSubmitting}
          >
            <Save className="mr-2 h-4 w-4" />
            Salvar como Rascunho
          </Button>
          <Button
            onClick={publishBid}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              "Criando concorrência..."
            ) : (
              <>
                <SendHorizonal className="mr-2 h-4 w-4" />
                Publicar Concorrência
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </Layout>
  );
}
