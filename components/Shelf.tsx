"use client";

import { useRef } from "react";
import type { Product } from "@/lib/products";
import ProductMini from "./ProductMini";

export default function Shelf({ title, items, action }: { title: string; items: Product[]; action?: React.ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const move = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="shelf">
      <div className="shelf-h">
        <h2>{title}</h2>
        <div className="shelf-nav">
          {action}
          <button type="button" onClick={() => move(-1)} aria-label="Voltar">&#8249;</button>
          <button type="button" onClick={() => move(1)} aria-label="Avançar">&#8250;</button>
        </div>
      </div>
      <div className="shelf-row" ref={row} data-lenis-prevent-horizontal>
        {items.map((p) => (
          <ProductMini key={p.id} p={p} />
        ))}
      </div>
    </div>
  );
}
