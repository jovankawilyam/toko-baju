import { products, type Product } from "./products";

export type OrderItem = {
  productId: string;
  size: string;
  qty: number;
};

export type Order = {
  id: string;
  date: string;
  customer: string;
  items: OrderItem[];
  status: "Lunas" | "Pending";
  expense: number;
};

export const orders: Order[] = [
  {
    id: "XYZ-2401",
    date: "2026-01-08",
    customer: "Andi Pratama",
    items: [{ productId: "t-shirt-x-black", size: "L", qty: 1 }],
    status: "Lunas",
    expense: 15000,
  },
  {
    id: "XYZ-2402",
    date: "2026-01-21",
    customer: "Bunga Maharani",
    items: [
      { productId: "t-shirt-miracle-black", size: "M", qty: 2 },
      { productId: "hoodie-xyz", size: "L", qty: 1 },
    ],
    status: "Lunas",
    expense: 25000,
  },
  {
    id: "XYZ-2403",
    date: "2026-02-03",
    customer: "Citra Lestari",
    items: [{ productId: "hoodie-xyz", size: "XL", qty: 1 }],
    status: "Lunas",
    expense: 18000,
  },
  {
    id: "XYZ-2404",
    date: "2026-02-14",
    customer: "Dedi Kurniawan",
    items: [{ productId: "t-shirt-x-black", size: "S", qty: 3 }],
    status: "Lunas",
    expense: 20000,
  },
  {
    id: "XYZ-2405",
    date: "2026-02-27",
    customer: "Eka Wulandari",
    items: [{ productId: "t-shirt-miracle-black", size: "L", qty: 1 }],
    status: "Pending",
    expense: 15000,
  },
  {
    id: "XYZ-2406",
    date: "2026-03-05",
    customer: "Fajar Ramadhan",
    items: [
      { productId: "hoodie-xyz", size: "M", qty: 2 },
      { productId: "t-shirt-x-black", size: "XL", qty: 1 },
    ],
    status: "Lunas",
    expense: 28000,
  },
  {
    id: "XYZ-2407",
    date: "2026-03-19",
    customer: "Gita Permata",
    items: [{ productId: "t-shirt-miracle-black", size: "S", qty: 2 }],
    status: "Lunas",
    expense: 15000,
  },
  {
    id: "XYZ-2408",
    date: "2026-04-02",
    customer: "Hendra Gunawan",
    items: [{ productId: "t-shirt-x-black", size: "M", qty: 1 }],
    status: "Lunas",
    expense: 15000,
  },
  {
    id: "XYZ-2409",
    date: "2026-04-16",
    customer: "Intan Nuraini",
    items: [
      { productId: "hoodie-xyz", size: "L", qty: 1 },
      { productId: "hoodie-xyz", size: "M", qty: 1 },
    ],
    status: "Lunas",
    expense: 26000,
  },
  {
    id: "XYZ-2410",
    date: "2026-05-01",
    customer: "Joko Susilo",
    items: [{ productId: "t-shirt-miracle-black", size: "XL", qty: 2 }],
    status: "Pending",
    expense: 18000,
  },
  {
    id: "XYZ-2411",
    date: "2026-05-13",
    customer: "Kirana Ayu",
    items: [
      { productId: "t-shirt-x-black", size: "M", qty: 1 },
      { productId: "hoodie-xyz", size: "L", qty: 1 },
    ],
    status: "Lunas",
    expense: 22000,
  },
  {
    id: "XYZ-2412",
    date: "2026-05-28",
    customer: "Lukman Hakim",
    items: [{ productId: "t-shirt-x-black", size: "L", qty: 4 }],
    status: "Lunas",
    expense: 30000,
  },
  {
    id: "XYZ-2413",
    date: "2026-06-06",
    customer: "Maya Sari",
    items: [{ productId: "hoodie-xyz", size: "XL", qty: 1 }],
    status: "Lunas",
    expense: 18000,
  },
  {
    id: "XYZ-2414",
    date: "2026-06-18",
    customer: "Naufal Aji",
    items: [
      { productId: "t-shirt-miracle-black", size: "M", qty: 2 },
      { productId: "hoodie-xyz", size: "L", qty: 2 },
    ],
    status: "Lunas",
    expense: 32000,
  },
  {
    id: "XYZ-2415",
    date: "2026-07-03",
    customer: "Oki Setiawan",
    items: [{ productId: "t-shirt-x-black", size: "S", qty: 1 }],
    status: "Lunas",
    expense: 15000,
  },
  {
    id: "XYZ-2416",
    date: "2026-07-17",
    customer: "Putri Handayani",
    items: [
      { productId: "hoodie-xyz", size: "M", qty: 1 },
      { productId: "t-shirt-miracle-black", size: "S", qty: 1 },
    ],
    status: "Lunas",
    expense: 22000,
  },
];

export function getProduct(id: string): Product | undefined {
  return productsById.get(id);
}

const productsById = new Map(
  products.map((p) => [p.id, p]),
);

export function orderTotal(order: Order) {
  return order.items.reduce(
    (sum, item) => sum + (getProduct(item.productId)?.price ?? 0) * item.qty,
    0,
  );
}

export function orderCost(order: Order) {
  return order.items.reduce(
    (sum, item) => sum + (getProduct(item.productId)?.cost ?? 0) * item.qty,
    0,
  );
}

export function formatRupiah(value: number) {
  return `Rp ${Math.round(value).toLocaleString("id-ID")}`;
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
