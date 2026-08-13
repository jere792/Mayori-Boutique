import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/app/data/products";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return { title: "Producto no encontrado | Mayori Boutique" };
  }

  return {
    title: `${product.nombre} | Mayori Boutique`,
    description: product.descripcion,
  };
}

export default async function ProductoPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <h1>{product.nombre}</h1>
      <p>{product.descripcion}</p>
    </main>
  );
}