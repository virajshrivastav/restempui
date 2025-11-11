import { RestaurantDetailTempData } from "@/types/restaurantTemp";

export const mockRestaurantData: RestaurantDetailTempData = {
  restaurant: {
    id: "RESID-195286",
    name: "Cafe Delight",
    location: "KP, Pune",
    cuisine: "North Indian",
    phone: "+91 98765 43210",
    email: "cafe.delight@example.com",
  },
  metrics: {
    activeDrives: 3,
    zvdPo: "30/Rs.",
    adsBudget: {
      total: 20000,
      utilized: 13000,
      percentage: 65,
    },
  },
  ncn: {
    priorities: {
      basis: 2,
      stepper: 0,
      flashSale: 0,
    },
    status: {
      la: { basis: 1, flashSale: 0, stepper: 0 },
      mm: { basis: 1, flashSale: 0, stepper: 0 },
      um: { basis: 0, flashSale: 0, stepper: 0 },
    },
    suggestedOffers: [
      {
        id: "1",
        type: "Basis",
        description: "20% off on orders above ₹500",
        discount: "20%",
      },
      {
        id: "2",
        type: "Stepper",
        description: "Get ₹100 off on orders above ₹800",
        discount: "₹100",
      },
    ],
    pitchSlots: [
      { id: "1", name: "Slot 1: 12 PM - 2 PM", checked: true },
      { id: "2", name: "Slot 2: 7 PM - 9 PM", checked: true },
      { id: "3", name: "Slot 3: 9 PM - 11 PM", checked: false },
    ],
    approved: "yes",
    converted: "later",
  },
  n2r: {
    currentStatus: {
      adv: 5,
      la: 3,
    },
    funnelStats: {
      requested: 246,
      approached: 43,
      converted: 20,
    },
    suggestedEdits: {
      la: 2,
      mm: 1,
      um: 0,
      cuisine: 1,
    },
    pitchSlots: [
      { id: "1", name: "Slot 1: Weekend Special", checked: true },
      { id: "2", name: "Slot 2: Weekday Lunch", checked: false },
    ],
    approved: "no",
    converted: null,
  },
  items: {
    menuItems: [
      {
        id: "1",
        name: "Paneer Butter Masala",
        category: "Main Course",
        price: 280,
        status: "active",
      },
      {
        id: "2",
        name: "Dal Makhani",
        category: "Main Course",
        price: 220,
        status: "active",
      },
      {
        id: "3",
        name: "Garlic Naan",
        category: "Breads",
        price: 60,
        status: "active",
      },
      {
        id: "4",
        name: "Gulab Jamun",
        category: "Desserts",
        price: 80,
        status: "inactive",
      },
    ],
    itemsToAdd: [
      "Chicken Biryani",
      "Veg Pulao",
      "Raita",
    ],
    scheduledDate: "2025-11-15",
  },
  promotional: {
    bogoItems: [
      "Paneer Butter Masala",
      "Dal Makhani",
    ],
    flashSaleItems: [
      "Garlic Naan",
      "Gulab Jamun",
    ],
    status: "pending",
    actionRequired: true,
  },
  comments: [
    {
      id: "1",
      author: "Rahul Sharma (KAM)",
      text: "Restaurant owner is interested in NCN drive. Follow up scheduled for next week.",
      timestamp: "2025-11-10T14:30:00Z",
    },
    {
      id: "2",
      author: "Priya Patel (KAM)",
      text: "Budget utilization is at 65%. Need to discuss additional campaigns.",
      timestamp: "2025-11-09T10:15:00Z",
    },
  ],
};

