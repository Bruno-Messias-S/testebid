
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "@/components/theme-provider";

// Authentication
import Login from "./pages/Login";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import Suppliers from "./pages/admin/Suppliers";
import Users from "./pages/admin/Users";
import BidSummary from "./pages/admin/BidSummary";
import CreateBid from "./pages/admin/CreateBid";
import BidDetails from "./pages/admin/BidDetails";
import AdminProfile from "./pages/admin/Profile";
import AdminSettings from "./pages/admin/Settings";
import Messaging from "./pages/admin/Messaging";

// Supplier pages
import SupplierDashboard from "./pages/supplier/Dashboard";
import BidsList from "./pages/supplier/BidsList";
import BidForm from "./pages/supplier/BidForm";
import ViewBid from "./pages/supplier/ViewBid";
import SupplierProfile from "./pages/supplier/Profile";
import SupplierSettings from "./pages/supplier/Settings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Redirect from index to login */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            
            {/* Authentication */}
            <Route path="/login" element={<Login />} />
            
            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/suppliers" element={<Suppliers />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/bids/summary" element={<BidSummary />} />
            <Route path="/admin/bids/create" element={<CreateBid />} />
            <Route path="/admin/bids/:id" element={<BidDetails />} />
            <Route path="/admin/messaging" element={<Messaging />} />
            <Route path="/admin/profile" element={<AdminProfile />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
            
            {/* Supplier Routes */}
            <Route path="/supplier/dashboard" element={<SupplierDashboard />} />
            <Route path="/supplier/bids" element={<BidsList />} />
            <Route path="/supplier/bids/:id" element={<BidForm />} />
            <Route path="/supplier/bids/:id/view" element={<ViewBid />} />
            <Route path="/supplier/profile" element={<SupplierProfile />} />
            <Route path="/supplier/settings" element={<SupplierSettings />} />
            
            {/* 404 Not Found */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
