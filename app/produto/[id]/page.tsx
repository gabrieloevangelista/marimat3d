import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { PRODUCTS, byId } from "@/lib/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = byId(id);
  if (!p) return {};
  return {
    title: `${p.name} personalizado | Marimat Personalizados 3D`,
    description: p.desc,
    openGraph: { title: `${p.name} | Marimat Personalizados 3D`, description: p.desc, images: [{ url: p.img }] },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = byId(id);
  if (!p) notFound();
  return <ProductDetail id={p.id} />;
}
