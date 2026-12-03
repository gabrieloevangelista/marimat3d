"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CONFIG } from "@/lib/config";
import { brl, clampQty, fetchProducts, productImages, unitPrice, type Product } from "@/lib/products";
import { useCart } from "./Cart";
import GhostImage from "./GhostImage";
import QtyStepper from "./QtyStepper";
import Reveal from "./Reveal";

function GhostCard() {
  return (
    <div className="card ghost" aria-hidden="true">
      <div className="ph sk" />
      <div className="body">
        <div className="sk-line w1" />
        <div className="sk-line w2" />
        <div className="sk-line w3" />
        <div className="sk-line w4" />
        <div className="sk-line w5" />
      </div>
    </div>
  );
}

function ProductGallery({ p }: { p: Product }) {
  const images = productImages(p);
  const [active, setActive] = useState(0);
  const total = images.length;

  if (total === 1) {
    return (
      <GhostImage
        className="ph"
        src={images[0]}
        alt={p.name}
        sizes="(max-width: 560px) 46vw, (max-width: 1000px) 46vw, 270px"
      />
    );
  }

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <div className="ph-wrap">
      <GhostImage
        className="ph"
        src={images[active]}
        alt={`${p.name}, foto ${active + 1} de ${total}`}
        sizes="(max-width: 560px) 46vw, (max-width: 1000px) 46vw, 270px"
      />
      <span className="ph-count" aria-hidden="true">
        {active + 1}/{total}
      </span>
      <button className="ph-nav prev" type="button" onClick={prev} aria-label={`Foto anterior de ${p.name}`}>
        &#8249;
      </button>
      <button className="ph-nav next" type="button" onClick={next} aria-label={`Próxima foto de ${p.name}`}>
        &#8250;
      </button>
      <div className="ph-thumbs" role="tablist" aria-label={`Fotos de ${p.name}`}>
        {images.map((src, idx) => (
          <button
            key={src}
            type="button"
            role="tab"
            aria-selected={idx === active}
            aria-label={`Ver foto ${idx + 1} de ${p.name}`}
            className={`ph-thumb ${idx === active ? "active" : ""}`}
            onClick={() => setActive(idx)}
          >
            <Image src={src} alt="" width={36} height={36} sizes="36px" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Card({ p, index }: { p: Product; index: number }) {
  const cart = useCart();
  const [qty, setQty] = useState(p.qty);
  const on = cart.has(p.id);
  const u = unitPrice(p, qty);

  const change = (v: number) => {
    const q = clampQty(v);
    setQty(q);
    cart.setQty(p.id, q);
  };

  return (
    <Reveal as="article" className="card" delay={(index % 4) * 70}>
      <ProductGallery p={p} />
      <div className="body">
        <span className="tag">{p.tag}</span>
        <h3>{p.name}</h3>
        <p>{p.desc}</p>
        <div className="price">
          <b>{brl.format(u)}</b>
          <span>por peça</span>
        </div>
        <div className="total">
          {brl.format(u * qty)} para {qty} un.
        </div>
        <div className="buy">
          <QtyStepper value={qty} label={`Quantidade de ${p.name}`} onChange={change} />
          <button
            className={`add ${on ? "in" : ""}`}
            type="button"
            aria-pressed={on}
            onClick={() => {
              cart.toggle(p.id, qty);
              if (!on) cart.notify("Adicionado ao pedido");
            }}
          >
            {on ? "No pedido" : "Adicionar"}
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export default function Products() {
  const [list, setList] = useState<Product[] | null>(null);

  useEffect(() => {
    let alive = true;
    fetchProducts().then((l) => alive && setList(l));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <div className="grid" aria-live="polite" aria-busy={!list}>
        {list ? list.map((p, i) => <Card key={p.id} p={p} index={i} />) : Array.from({ length: 12 }, (_, i) => <GhostCard key={i} />)}
      </div>
      {list && (
        <p className="fineprint">
          {CONFIG.pricesPlaceholder
            ? "Valores ilustrativos. O preço final depende da arte e é confirmado no orçamento."
            : "Valores por peça, conforme a quantidade. O preço final é confirmado no orçamento."}
        </p>
      )}
    </>
  );
}
