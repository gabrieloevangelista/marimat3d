"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CONFIG } from "@/lib/config";
import { brl, clampQty, fetchProducts, fromPrice, productImages, unitPrice, type Product } from "@/lib/products";
import { FILTERS, segLabel } from "@/lib/segments";
import { useCart } from "./Cart";
import { useShop } from "./Shop";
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

function Card({ p, index }: { p: Product; index: number }) {
  const cart = useCart();
  const [qty, setQty] = useState(p.qty);
  const on = cart.has(p.id);
  const u = unitPrice(p, qty);
  const photos = productImages(p).length;

  useEffect(() => {
    if (on) setQty(cart.items[p.id]);
  }, [on, cart.items, p.id]);

  const change = (v: number) => {
    const q = clampQty(v);
    setQty(q);
    cart.setQty(p.id, q);
  };

  return (
    <Reveal as="article" className="card" delay={(index % 4) * 70}>
      <Link className="ph-link" href={`/produto/${p.id}`} aria-label={`Ver ${p.name}`}>
        <GhostImage className="ph" src={p.img} alt={p.name} sizes="(max-width: 560px) 46vw, (max-width: 1000px) 46vw, 270px" />
        {photos > 1 && <span className="ph-count">{photos} fotos</span>}
      </Link>
      <div className="body">
        <span className="tag">{p.tag}</span>
        <h3>
          <Link href={`/produto/${p.id}`}>{p.name}</Link>
        </h3>
        <p>{p.desc}</p>
        <div className="price">
          <b>{brl.format(u)}</b>
          <span>por peça</span>
        </div>
        <div className="total">
          {brl.format(u * qty)} para {qty} un.
          {u > fromPrice(p) && <em> · {brl.format(fromPrice(p))} a partir de {p.tiers[p.tiers.length - 1][0]} un.</em>}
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

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export default function Products() {
  const [list, setList] = useState<Product[] | null>(null);
  const [sort, setSort] = useState("rel");
  const { seg, setSeg, q, setQ } = useShop();

  useEffect(() => {
    let alive = true;
    fetchProducts().then((l) => alive && setList(l));
    return () => {
      alive = false;
    };
  }, []);

  const shown = useMemo(() => {
    if (!list) return null;
    let l = list;
    if (seg !== "todos") l = l.filter((p) => p.segs.includes(seg));
    if (q) {
      const t = norm(q).split(/\s+/).filter(Boolean);
      l = l.filter((p) => {
        const hay = norm([p.name, p.tag, p.desc].join(" "));
        return t.every((w) => hay.includes(w));
      });
    }
    if (sort === "asc") l = [...l].sort((a, b) => fromPrice(a) - fromPrice(b));
    if (sort === "desc") l = [...l].sort((a, b) => fromPrice(b) - fromPrice(a));
    if (sort === "az") l = [...l].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    return l;
  }, [list, seg, q, sort]);

  const info = shown
    ? [
        shown.length + (shown.length === 1 ? " modelo" : " modelos"),
        seg !== "todos" ? "para " + segLabel(seg).toLowerCase() : "",
        q ? `com "${q}"` : "",
      ]
        .filter(Boolean)
        .join(" ")
    : "";

  return (
    <>
      <div className="shop-tools">
        <div className="chips" role="group" aria-label="Filtrar por segmento">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className={seg === f.id ? "on" : ""} aria-pressed={seg === f.id} onClick={() => setSeg(f.id)}>
              {f.id === "todos" ? "Todos" : f.label}
            </button>
          ))}
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar">
          <option value="rel">Mais relevantes</option>
          <option value="asc">Menor preço por peça</option>
          <option value="desc">Maior preço por peça</option>
          <option value="az">Nome A a Z</option>
        </select>
      </div>
      {shown && (
        <p className="result" aria-live="polite">
          {info}
          {(q || seg !== "todos") && (
            <button
              type="button"
              onClick={() => {
                setQ("");
                setSeg("todos");
              }}
            >
              Ver todos
            </button>
          )}
        </p>
      )}
      <div className="grid" aria-busy={!list}>
        {shown ? shown.map((p, i) => <Card key={p.id} p={p} index={i} />) : Array.from({ length: 8 }, (_, i) => <GhostCard key={i} />)}
      </div>
      {shown && !shown.length && (
        <p className="empty-list">
          Nenhum modelo encontrado. A Marimat pode modelar um brinde exclusivo:{" "}
          <Link href="/produto/sob-medida">ver miniatura sob medida</Link>.
        </p>
      )}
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
