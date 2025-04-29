import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { Lock, LogIn, Briefcase, Truck } from "lucide-react";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";

const loginSchema = z.object({
  email: z.string().email({ message: "Email inválido" }),
  password: z.string().min(6, { message: "A senha precisa ter no mínimo 6 caracteres" }),
});

const Login = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [userType, setUserType] = useState<"admin" | "supplier">("supplier");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      loginSchema.parse(formData);
      
      // Mock authentication - replace with real authentication later
      setTimeout(() => {
        localStorage.setItem("userRole", userType);
        
        if (userType === "admin") {
          navigate("/admin/dashboard");
          toast({
            title: "Login como Administrador",
            description: "Você foi autenticado como Administrador.",
          });
        } else {
          navigate("/supplier/dashboard");
          toast({
            title: "Login como Fornecedor",
            description: "Você foi autenticado como Fornecedor.",
          });
        }
        
        setIsLoading(false);
      }, 800);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof typeof errors] = err.message;
          }
        });
        setErrors(newErrors);
      }
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-start bg-cover bg-center bg-no-repeat relative"
      style={{ 
        backgroundImage: 'url("/lovable-uploads/95861a06-3f00-4261-ba8f-92920bfa20db.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="w-full max-w-md p-8 mt-16">
        <Card className="shadow-lg bg-white/95 backdrop-blur-sm">
          <Tabs defaultValue="supplier" onValueChange={(value) => setUserType(value as "admin" | "supplier")}>
            <div className="px-6 pb-2 pt-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="supplier" className="flex items-center gap-2">
                  <Truck className="h-4 w-4" />
                  Fornecedor
                </TabsTrigger>
                <TabsTrigger value="admin" className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4" />
                  Administrador
                </TabsTrigger>
              </TabsList>
            </div>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "border-red-500" : ""}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500">{errors.email}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Senha"
                    value={formData.password}
                    onChange={handleChange}
                    className={errors.password ? "border-red-500" : ""}
                  />
                  {errors.password && (
                    <p className="text-sm text-red-500">{errors.password}</p>
                  )}
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    "Entrando..."
                  ) : (
                    <>
                      <LogIn className="mr-2 h-4 w-4" /> 
                      Entrar como {userType === "admin" ? "Administrador" : "Fornecedor"}
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Tabs>
          
          <CardFooter className="flex justify-center">
            <div className="flex items-center text-sm text-muted-foreground">
              <Lock className="mr-2 h-4 w-4" />
              Acesso apenas para empresas convidadas
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Login;
