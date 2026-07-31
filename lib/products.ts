export type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  cost: number;
  sizes: string[];
  material: string;
  print: string;
  inStock: boolean;
  description: string;
};

export const products: Product[] = [
  {
    id: "t-shirt-x-black",
    name: "T-Shirt X Black",
    image: "/img/demo-image-01.jpg",
    price: 98700,
    cost: 55000,
    sizes: ["S", "M", "L", "XL"],
    material: "Cotton Combed 24s",
    print: "DTF Screen Print",
    inStock: false,
    description:
      "Regular fit short sleeve t-shirt with DTF screen-printed. Katalog pertama dari XYZIE INC.",
  },
  {
    id: "t-shirt-miracle-black",
    name: "T-Shirt Miracle Black",
    image: "/img/demo-image-02.jpg",
    price: 98700,
    cost: 55000,
    sizes: ["S", "M", "L", "XL"],
    material: "Cotton Combed 24s",
    print: "DTF Screen Print",
    inStock: false,
    description:
      "Regular fit short sleeve t-shirt dengan desain khas. Bahan nyaman untuk daily wear.",
  },
  {
    id: "hoodie-xyz",
    name: "Hoodie XYZ",
    image: "/img/ipad.png",
    price: 149700,
    cost: 95000,
    sizes: ["M", "L", "XL"],
    material: "Cotton Fleece 280gsm",
    print: "DTF / Embroidery",
    inStock: true,
    description:
      "Hoodie premium dengan desain minimalis. Hangat dan nyaman untuk kegiatan sehari-hari.",
  },
];

export function formatPrice(price: number) {
  return `Rp ${price.toLocaleString("id-ID")}`;
}
