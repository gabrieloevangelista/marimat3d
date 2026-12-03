"use client";

import { useState } from "react";
import { SEGMENTS, type Segment } from "@/lib/segments";
import { useCart } from "./Cart";
import GhostImage from "./GhostImage";
import Reveal from "./Reveal";

const FILTERS = [
  { id: "todos", label: "Todos os segmentos" },
  { id: "dentistas", label: "Dentistas" },
  { id: "advogados", label: "Advogados" },
  { id: "celulares", label: "Lojas de celulares" },
  { id: "estetica", label: "Salões e estética" },
  { id: "saude", label: "Farmácias e clínicas" },
  { id: "gastronomia", label: "Cafés e comércio" },
];

function SegmentCard({ s, index, featured }: { s: Segment; index: number; featured: boolean }) {
  const cart = useCart();
  const inCart = cart.has(s.productId);

  return (
    <Reveal
      as="article"
      className={`seg-card ${featured ? "seg-featured" : ""}`}
      delay={featured ? 0 : (index % 3) * 70}
    >
      <GhostImage
        className="seg-img"
        src={s.img}
        alt={s.alt}
        sizes={featured ? "(max-width: 1000px) 100vw, 480px" : "(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 360px"}
      />
      <div className="seg-body">
        <span className="seg-badge">{s.badge}</span>
        <h3>{s.title}</h3>
        <p className="seg-sub">{s.subtitle}</p>
        <ul className="seg-ideas">
          {s.ideas.map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>
        <div className="seg-actions">
          <button
            className="btn btn-primary btn-sm"
            type="button"
            onClick={() => {
              cart.addAndOpen(s.productId, s.suggestedQty, s.note);
              if (!inCart) cart.notify(`${s.productLabel} adicionado ao pedido`);
            }}
          >
            {inCart ? "Ver no meu pedido" : `Pedir para ${s.badge.toLowerCase()}`}
          </button>
          <span className="seg-hint">Sugestão: {s.productLabel} ({s.suggestedQty} un.)</span>
        </div>
      </div>
    </Reveal>
  );
}

export default function Segments() {
  const [active, setActive] = useState("todos");
  const cart = useCart();
  const visible = active === "todos" ? SEGMENTS : SEGMENTS.filter((s) => s.id === active);
  const featured = active !== "todos";

  return (
    <>
      <div className="seg-tabs-wrap">
        <div className="seg-tabs" role="tablist" aria-label="Filtrar brindes por segmento">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active === f.id}
              className={`seg-tab ${active === f.id ? "active" : ""}`}
              onClick={(e) => {
                setActive(f.id);
                e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`seg-grid ${featured ? "single" : ""}`}>
        {visible.map((s, i) => (
          <SegmentCard key={s.id} s={s} index={i} featured={featured} />
        ))}
      </div>

      <Reveal className="seg-custom" delay={120}>
        <div>
          <b>Outro segmento ou ideia exclusiva?</b>
          <span>Imobiliárias, academias, pet shops, oficinas ou escolas: modelamos o brinde do seu negócio em 3D.</span>
        </div>
        <button
          className="btn btn-line btn-sm"
          type="button"
          onClick={() =>
            cart.addAndOpen(
              "sob-medida",
              50,
              "Quero uma sugestão de brinde 3D sob medida para o meu segmento."
            )
          }
        >
          Criar brinde sob medida
        </button>
      </Reveal>
    </>
  );
}
