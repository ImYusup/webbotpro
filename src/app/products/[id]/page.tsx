// src/app/products/[id]/page.tsx

import { notFound, redirect } from "next/navigation";
import { products } from "@/data/products";
import ProductDetail from "@/components/ProductDetail";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  // Legacy endpoint: WhatsApp Market Signal was renamed to Trend Signal Telegram.
  if (id === "market-signal") {
    redirect("/products/trend-signal");
  }

  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}