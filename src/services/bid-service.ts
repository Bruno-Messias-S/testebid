
import EmailService from "./email-service";

// This is a mock service that would be replaced with real API calls in production

interface Supplier {
  id: string;
  name: string;
  email: string;
}

export interface CustomField {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'number' | 'textarea' | 'select';
  section: string;
  options?: string[];
  required: boolean;
}

export interface Bid {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  endDate: Date;
  status: 'draft' | 'active' | 'closed';
  suppliers: Supplier[];
  customFields?: CustomField[];
}

// Mock data
let mockBids: Bid[] = [
  {
    id: "BID-2023-001",
    title: "Transporte Aéreo Brasil-EUA 2023",
    description: "Concorrência para serviços de transporte aéreo entre Brasil e EUA",
    createdAt: new Date("2023-05-15"),
    endDate: new Date("2023-06-15"),
    status: "active",
    suppliers: [
      { id: "1", name: "Transportes Brasil Ltda", email: "contato@transportesbrasil.com" },
      { id: "2", name: "Global Logistics Inc", email: "bids@globallogistics.com" }
    ]
  },
  {
    id: "BID-2023-002",
    title: "Transporte Marítimo Ásia-Brasil 2023",
    description: "Concorrência para serviços de transporte marítimo entre Ásia e Brasil",
    createdAt: new Date("2023-05-20"),
    endDate: new Date("2023-06-20"),
    status: "active",
    suppliers: [
      { id: "1", name: "Transportes Brasil Ltda", email: "contato@transportesbrasil.com" },
      { id: "3", name: "Pacific Shipping Co", email: "info@pacificshipping.com" }
    ]
  }
];

// Get all bids
export const getAllBids = async (): Promise<Bid[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockBids);
    }, 500);
  });
};

// Get bid by ID
export const getBidById = async (id: string): Promise<Bid | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const bid = mockBids.find(b => b.id === id) || null;
      resolve(bid);
    }, 500);
  });
};

// Create new bid
export const createBid = async (bidData: Partial<Bid>): Promise<Bid> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newBid: Bid = {
        id: `BID-${new Date().getFullYear()}-${String(mockBids.length + 1).padStart(3, '0')}`,
        title: bidData.title || "Nova Concorrência",
        description: bidData.description || "",
        createdAt: new Date(),
        endDate: bidData.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        status: bidData.status || "draft",
        suppliers: bidData.suppliers || [],
        customFields: bidData.customFields || []
      };
      
      mockBids.push(newBid);
      
      // Send notification emails to suppliers
      if (newBid.status === 'active' && newBid.suppliers.length > 0) {
        newBid.suppliers.forEach(supplier => {
          EmailService.sendBidNotification(supplier.email, newBid.id, newBid.title);
        });
        
        // Schedule deadline reminders
        const supplierEmails = newBid.suppliers.map(s => s.email);
        EmailService.scheduleDeadlineReminders(
          newBid.id,
          newBid.title,
          newBid.endDate,
          supplierEmails
        );
      }
      
      resolve(newBid);
    }, 1000);
  });
};

// Update bid
export const updateBid = async (id: string, bidData: Partial<Bid>): Promise<Bid | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const bidIndex = mockBids.findIndex(b => b.id === id);
      if (bidIndex === -1) {
        resolve(null);
        return;
      }
      
      const oldStatus = mockBids[bidIndex].status;
      const wasActive = oldStatus === 'active';
      
      // Update bid data
      mockBids[bidIndex] = {
        ...mockBids[bidIndex],
        ...bidData,
      };
      
      const updatedBid = mockBids[bidIndex];
      const isNowActive = updatedBid.status === 'active';
      
      // If bid was not active and is now active, send notifications
      if (!wasActive && isNowActive && updatedBid.suppliers.length > 0) {
        updatedBid.suppliers.forEach(supplier => {
          EmailService.sendBidNotification(supplier.email, updatedBid.id, updatedBid.title);
        });
        
        // Schedule deadline reminders
        const supplierEmails = updatedBid.suppliers.map(s => s.email);
        EmailService.scheduleDeadlineReminders(
          updatedBid.id,
          updatedBid.title,
          updatedBid.endDate,
          supplierEmails
        );
      }
      
      resolve(updatedBid);
    }, 1000);
  });
};

// Export a service object for easy importing
export const BidService = {
  getAllBids,
  getBidById,
  createBid,
  updateBid
};

export default BidService;
