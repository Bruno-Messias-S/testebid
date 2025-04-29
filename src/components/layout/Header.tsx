
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { 
  LogOut,
  Menu,
  User,
  FileText,
  BarChart2,
  Database,
  Settings,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/use-toast";

interface HeaderProps {
  userRole?: string;
}

export function Header({ userRole = "supplier" }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/login");
    toast({
      title: "Sessão encerrada",
      description: "Você foi desconectado com sucesso.",
    });
  };

  const handleProfileClick = () => {
    navigate(`/${userRole}/profile`);
  };

  const handleSettingsClick = () => {
    navigate(`/${userRole}/settings`);
  };

  const isAdmin = userRole === "admin";
  const baseRoute = isAdmin ? "/admin" : "/supplier";

  const navigationItems = [
    {
      name: "Dashboard",
      href: `${baseRoute}/dashboard`,
      icon: BarChart2,
    },
    {
      name: isAdmin ? "Compilador de Propostas" : "Formulários de Bidding",
      href: isAdmin ? `${baseRoute}/bids/summary` : `${baseRoute}/bids`,
      icon: FileText,
    },
  ];

  if (isAdmin) {
    navigationItems.push({
      name: "Gerenciar Origens",
      href: "/admin/suppliers",
      icon: Database,
    });
    navigationItems.push({
      name: "Gerenciar Usuários",
      href: "/admin/users",
      icon: Users,
    });
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link to={`${baseRoute}/dashboard`} className="flex items-center space-x-2">
            <span className="font-bold text-xl">Portal do Fornecedor Strattner</span>
          </Link>
          <div className="hidden md:flex items-center ml-8">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center text-sm font-medium mr-6",
                  location.pathname === item.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  <span className="hidden md:inline-flex">
                    {isAdmin ? "Administrador" : "Fornecedor"}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-background border shadow-md">
                <DropdownMenuItem onClick={handleProfileClick}>
                  <User className="h-4 w-4 mr-2" />
                  Perfil
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleSettingsClick}>
                  <Settings className="h-4 w-4 mr-2" />
                  Configurações
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile menu */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[240px] sm:w-[300px]">
              <div className="flex flex-col gap-4 py-4">
                <div className="px-3 py-2">
                  <h2 className="mb-2 text-lg font-semibold">Navegação</h2>
                  <div className="space-y-1">
                    {navigationItems.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={cn(
                          "flex items-center rounded-md px-3 py-2 text-sm",
                          location.pathname === item.href
                            ? "bg-accent text-accent-foreground"
                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        )}
                      >
                        <item.icon className="mr-2 h-4 w-4" />
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="px-3 py-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex w-full items-center justify-start rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-100"
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleLogout();
                    }}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sair
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
