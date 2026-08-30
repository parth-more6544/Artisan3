import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  ArtisanProfile,
  BulkRfq,
  CustomOrderRequest,
  BuyerInquiry,
  ModerationAlert,
  ComplaintRecord,
  RfqQuote,
  CustomQuote
} from '../types';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';
import { SAMPLE_ARTISANS } from '../data/sampleArtisans';
import {
  SAMPLE_BULK_RFQS,
  SAMPLE_CUSTOM_ORDERS,
  SAMPLE_MODERATION_ALERTS,
  SAMPLE_COMPLAINTS
} from '../data/sampleRfqs';
import { scanProductListingForAnomalies } from '../services/moderationService';

interface StoreContextType {
  platformName: string;
  setPlatformName: (name: string) => void;
  products: Product[];
  artisans: ArtisanProfile[];
  rfqs: BulkRfq[];
  customOrders: CustomOrderRequest[];
  inquiries: BuyerInquiry[];
  moderationAlerts: ModerationAlert[];
  complaints: ComplaintRecord[];
  wishlist: string[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'views' | 'saves' | 'ordersCount'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleWishlist: (productId: string) => void;
  sendBuyerInquiry: (inquiry: Omit<BuyerInquiry, 'id' | 'createdAt' | 'status'>) => void;
  createBulkRfq: (rfq: Omit<BulkRfq, 'id' | 'createdAt' | 'status' | 'quotes'>) => void;
  submitRfqQuote: (rfqId: string, quote: Omit<RfqQuote, 'id' | 'createdAt'>) => void;
  createCustomOrder: (order: Omit<CustomOrderRequest, 'id' | 'createdAt' | 'status' | 'quotes'>) => void;
  submitCustomQuote: (orderId: string, quote: Omit<CustomQuote, 'id' | 'createdAt'>) => void;
  updateCustomOrderStatus: (orderId: string, status: CustomOrderRequest['status']) => void;
  verifyArtisan: (artisanId: string) => void;
  resolveModerationAlert: (alertId: string) => void;
  resolveComplaint: (complaintId: string, resolution: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [platformName, setPlatformName] = useState<string>('Kala Link');
  const [products, setProducts] = useState<Product[]>(SAMPLE_PRODUCTS);
  const [artisans, setArtisans] = useState<ArtisanProfile[]>(SAMPLE_ARTISANS);
  const [rfqs, setRfqs] = useState<BulkRfq[]>(SAMPLE_BULK_RFQS);
  const [customOrders, setCustomOrders] = useState<CustomOrderRequest[]>(SAMPLE_CUSTOM_ORDERS);
  const [inquiries, setInquiries] = useState<BuyerInquiry[]>([]);
  const [moderationAlerts, setModerationAlerts] = useState<ModerationAlert[]>(SAMPLE_MODERATION_ALERTS);
  const [complaints, setComplaints] = useState<ComplaintRecord[]>(SAMPLE_COMPLAINTS);
  const [wishlist, setWishlist] = useState<string[]>(['prod-001', 'prod-003']);

  // Load local storage on mount if available
  useEffect(() => {
    const savedProducts = localStorage.getItem('kalalink_products');
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (e) {}
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('kalalink_products', JSON.stringify(newProducts));
  };

  const addProduct = (newProdData: Omit<Product, 'id' | 'createdAt' | 'views' | 'saves' | 'ordersCount'>): Product => {
    const id = `prod-${Date.now().toString().slice(-4)}`;
    const newProduct: Product = {
      ...newProdData,
      id,
      views: 1,
      saves: 0,
      ordersCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };

    // Automated listing anomaly scan
    const anomalies = scanProductListingForAnomalies(newProduct);
    if (anomalies.length > 0) {
      newProduct.isFlagged = true;
      newProduct.flagReason = anomalies[0].message;
      setModerationAlerts((prev) => [...anomalies, ...prev]);
    }

    const updated = [newProduct, ...products];
    saveProducts(updated);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const updated = products.map((p) => (p.id === id ? { ...p, ...updates } : p));
    saveProducts(updated);
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    saveProducts(updated);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const sendBuyerInquiry = (inquiry: Omit<BuyerInquiry, 'id' | 'createdAt' | 'status'>) => {
    const newInquiry: BuyerInquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setInquiries((prev) => [newInquiry, ...prev]);
  };

  const createBulkRfq = (rfqData: Omit<BulkRfq, 'id' | 'createdAt' | 'status' | 'quotes'>) => {
    const newRfq: BulkRfq = {
      ...rfqData,
      id: `rfq-${Date.now().toString().slice(-4)}`,
      status: 'open',
      quotes: [],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setRfqs((prev) => [newRfq, ...prev]);
  };

  const submitRfqQuote = (rfqId: string, quoteData: Omit<RfqQuote, 'id' | 'createdAt'>) => {
    const quote: RfqQuote = {
      ...quoteData,
      id: `q-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setRfqs((prev) =>
      prev.map((rfq) => {
        if (rfq.id === rfqId) {
          return {
            ...rfq,
            status: 'quotes_received',
            quotes: [...rfq.quotes, quote]
          };
        }
        return rfq;
      })
    );
  };

  const createCustomOrder = (orderData: Omit<CustomOrderRequest, 'id' | 'createdAt' | 'status' | 'quotes'>) => {
    const newOrder: CustomOrderRequest = {
      ...orderData,
      id: `cust-${Date.now().toString().slice(-4)}`,
      status: 'pending',
      quotes: [],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setCustomOrders((prev) => [newOrder, ...prev]);
  };

  const submitCustomQuote = (orderId: string, quoteData: Omit<CustomQuote, 'id' | 'createdAt'>) => {
    const quote: CustomQuote = {
      ...quoteData,
      id: `cq-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setCustomOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          return {
            ...order,
            status: 'quotes_received',
            quotes: [...order.quotes, quote]
          };
        }
        return order;
      })
    );
  };

  const updateCustomOrderStatus = (orderId: string, status: CustomOrderRequest['status']) => {
    setCustomOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const verifyArtisan = (artisanId: string) => {
    setArtisans((prev) =>
      prev.map((a) => (a.id === artisanId ? { ...a, isVerified: !a.isVerified } : a))
    );
  };

  const resolveModerationAlert = (alertId: string) => {
    setModerationAlerts((prev) =>
      prev.map((alert) => (alert.id === alertId ? { ...alert, status: 'resolved' } : alert))
    );
  };

  const resolveComplaint = (complaintId: string, _resolution: string) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === complaintId ? { ...c, status: 'resolved' } : c))
    );
  };

  return (
    <StoreContext.Provider
      value={{
        platformName,
        setPlatformName,
        products,
        artisans,
        rfqs,
        customOrders,
        inquiries,
        moderationAlerts,
        complaints,
        wishlist,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleWishlist,
        sendBuyerInquiry,
        createBulkRfq,
        submitRfqQuote,
        createCustomOrder,
        submitCustomQuote,
        updateCustomOrderStatus,
        verifyArtisan,
        resolveModerationAlert,
        resolveComplaint
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
