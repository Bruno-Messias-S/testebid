
import { ReactNode, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Header } from "./Header";

interface LayoutProps {
  children: ReactNode;
  requireAuth?: boolean;
}

export function Layout({ children, requireAuth = true }: LayoutProps) {
  const [userRole, setUserRole] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check authentication
    const role = localStorage.getItem("userRole");
    setUserRole(role);

    if (requireAuth && !role) {
      // Redirect to login if not authenticated
      navigate("/login");
    } else if (role) {
      // Route protection based on role
      const isAdminRoute = location.pathname.startsWith("/admin");
      const isSupplierRoute = location.pathname.startsWith("/supplier");
      
      if (isAdminRoute && role !== "admin") {
        navigate("/supplier/dashboard");
      } else if (isSupplierRoute && role !== "supplier" && role !== "admin") {
        navigate("/login");
      }
    }
  }, [location.pathname, navigate, requireAuth]);

  if (requireAuth && !userRole) {
    return null; // Don't render anything while checking auth
  }

  return (
    <div className="min-h-screen flex flex-col">
      {requireAuth && <Header userRole={userRole || undefined} />}
      <main className="flex-1 container py-6">
        {children}
      </main>
      <footer className="border-t py-4 bg-muted/40">
        <div className="container text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Portal do Fornecedor Strattner
        </div>
      </footer>
    </div>
  );
}
