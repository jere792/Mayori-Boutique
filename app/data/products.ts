export interface Product {
  id: string;
  nombre: string;
  precio: number;
  categoria: string;
  descripcion: string;
  imagen: string;
}

export const products: Product[] = [
  {
    id: "1",
    nombre: "Producto 1",
    precio: 150,
    categoria: "Ropa",
    descripcion: "Descripción del producto 1.",
    imagen: "/placeholder.svg",
  },
  {
    id: "2",
    nombre: "Producto 2",
    precio: 200,
    categoria: "Accesorios",
    descripcion: "Descripción del producto 2.",
    imagen: "/placeholder.svg",
  },
  {
    id: "3",
    nombre: "Producto 3",
    precio: 120,
    categoria: "Ropa",
    descripcion: "Descripción del producto 3.",
    imagen: "/placeholder.svg",
  },
  {
    id: "4",
    nombre: "Producto 4",
    precio: 350,
    categoria: "Bolsos",
    descripcion: "Descripción del producto 4.",
    imagen: "/placeholder.svg",
  },
  {
    id: "5",
    nombre: "Producto 5",
    precio: 90,
    categoria: "Ropa",
    descripcion: "Descripción del producto 5.",
    imagen: "/placeholder.svg",
  },
  {
    id: "6",
    nombre: "Producto 6",
    precio: 260,
    categoria: "Calzado",
    descripcion: "Descripción del producto 6.",
    imagen: "/placeholder.svg",
  },
  {
    id: "7",
    nombre: "Producto 7",
    precio: 180,
    categoria: "Accesorios",
    descripcion: "Descripción del producto 7.",
    imagen: "/placeholder.svg",
  },
  {
    id: "8",
    nombre: "Producto 8",
    precio: 410,
    categoria: "Bolsos",
    descripcion: "Descripción del producto 8.",
    imagen: "/placeholder.svg",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
