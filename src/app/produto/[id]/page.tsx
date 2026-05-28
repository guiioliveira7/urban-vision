import { notFound } from "next/navigation";
import { getProductById, products } from "@/data/products";
import { ProductDetail } from "@/components/product/ProductDetail";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Produto não encontrado" };
  return {
    title: `${product.name} | Urban Vision`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
