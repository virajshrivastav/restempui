// TypeScript interfaces for temporary restaurant detail UI

export interface RestaurantTempData {
  id: string;
  name: string;
  location: string;
  cuisine: string;
  phone?: string;
  email?: string;
}

export interface RestaurantMetrics {
  activeDrives: number;
  zvdPo: string;
  adsBudget: {
    total: number;
    utilized: number;
    percentage: number;
  };
}

export interface PitchSlot {
  id: string;
  name: string;
  checked: boolean;
}

export interface SuggestedOffer {
  id: string;
  type: string;
  description: string;
  discount?: string;
}

export interface NCNData {
  priorities: {
    basis: number;
    stepper: number;
    flashSale: number;
  };
  status: {
    la: { basis: number; flashSale: number; stepper: number };
    mm: { basis: number; flashSale: number; stepper: number };
    um: { basis: number; flashSale: number; stepper: number };
  };
  suggestedOffers: SuggestedOffer[];
  pitchSlots: PitchSlot[];
  approved: "yes" | "no" | "later" | null;
  converted: "yes" | "no" | "later" | null;
}

export interface N2RData {
  currentStatus: {
    adv: number;
    la: number;
  };
  funnelStats: {
    requested: number;
    approached: number;
    converted: number;
  };
  suggestedEdits: {
    la: number;
    mm: number;
    um: number;
    cuisine: number;
  };
  pitchSlots: PitchSlot[];
  approved: "yes" | "no" | "later" | null;
  converted: "yes" | "no" | "later" | null;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  status: "active" | "inactive";
}

export interface ItemsData {
  menuItems: MenuItem[];
  itemsToAdd: string[];
  scheduledDate?: string;
}

export interface PromotionalData {
  bogoItems: string[];
  flashSaleItems: string[];
  status: "pending" | "active" | "scheduled";
  actionRequired: boolean;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export interface RestaurantDetailTempData {
  restaurant: RestaurantTempData;
  metrics: RestaurantMetrics;
  ncn: NCNData;
  n2r: N2RData;
  items: ItemsData;
  promotional: PromotionalData;
  comments: Comment[];
}

