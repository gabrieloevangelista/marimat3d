"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CONFIG, waLink } from "@/lib/config";
import { brl, byId, clampQty, productImages, related, tierLabel, unitPrice } from "@/lib/products";
import { segLabel } from "@/lib/segments";
import { useCart } from "./Cart";
import { useShop } from "./Shop";
import GhostImage from "./GhostImage";
import Perks from "./Perks";
import QtyStepper from "./QtyStepper";
import Shelf from "./Shelf";

export default function ProductDetail({ id }: { id: string }) {
  const p = byId(id)!;
  const cart = useCart();
  const { setSeg, goTo } = useShop();
  const images = productImages(p);
  const [photo, setPhoto] = useState(0);
  const inCart = cart.has(p.id);
  const [qty, setQty] = useState(inCart ? cart.items[p.id] : p.qty);
  const u = unitPrice(p, qty);
  const tierIdx = p.tiers.filter((t) => qty >= t[0]).length - 1;
  const picks = Array.from(new Set([p.qty, ...p.tiers.slice(1).map((t) => t[0])])).sort((a, b) => a - b);

  const change = (v: number) => {
    const q = clampQty(v);
    setQty(q);
    if (inCart) cart.setQty(p.id, q);
  };

  const add = () => {
    cart.upsert(p.id, qty);
    cart.notify(inCart ? "Quantidade atualizada no pedido" : "Adicionado ao pedido");
  };
  const quote = () => {
    cart.upsert(p.id, qty);
    cart.open();
  };

  const seg = p.segs[0];

  return (
    <main className="pdp-page">
      <div className="wrap">
        <nav className="crumbs" aria-label="Você está em">
          <Link href="/">Início</Link>
          <span aria-hidden="true">›</span>
          {seg ? (
            <button
              type="button"
              onClick={() => {
                setSeg(seg);
                goTo("#produtos");
              }}
            >
              {segLabel(seg)}
            </button>
          ) : (
            <Link href="/#produtos">Loja de brindes</Link>
          )}
          <span aria-hidden="true">›</span>
          <span>{p.name}</span>
        </nav>

        <div className="pdp">
          <div className="gallery">
            <div className="g-thumbs" role="tablist" aria-label={`Fotos de ${p.name}`}>
              {images.length > 1 &&
                images.map((src, i) => (
                  <button key={src} type="button" role="tab" aria-selected={i === photo} className={i === photo ? "on" : ""} onClick={() => setPhoto(i)} aria-label={`Foto ${i + 1} de ${images.length}`}>
                    <Image src={src} alt="" width={64} height={64} sizes="64px" />
                  </button>
                ))}
            </div>
            <GhostImage key={images[photo]} className="g-main" src={images[photo]} alt={`${p.name}, foto ${photo + 1} de ${images.length}`} sizes="(max-width: 900px) 100vw, 560px" priority />
          </div>

          <div className="buybox">
            <span className="tag">{p.tag}</span>
            <h1>{p.name}</h1>
            <p className="pdp-desc">{p.desc}</p>

            <div className="pdp-price">
              <b>{brl.format(u)}</b>
              <span>por peça com {qty} un.</span>
            </div>

            <table className="tiers">
              <caption>Quanto mais peças, menor o valor</caption>
              <tbody>
                {p.tiers.map((t, i) => (
                  <tr key={t[0]} className={i === tierIdx ? "on" : ""}>
                    <th scope="row">{tierLabel(p, i)}</th>
                    <td>{brl.format(t[1])} por peça</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="qty-row">
              <span className="qty-l">Quantidade</span>
              <QtyStepper value={qty} label={`Quantidade de ${p.name}`} onChange={change} />
              <div className="picks">
                {picks.map((n) => (
                  <button key={n} type="button" className={qty === n ? "on" : ""} onClick={() => change(n)}>
                    {n} un.
                  </button>
                ))}
              </div>
            </div>

            <p className="pdp-total">
              Estimativa: <b>{brl.format(u * qty)}</b>
              {CONFIG.pricesPlaceholder && <span> · valores ilustrativos, confirmados no orçamento</span>}
            </p>

            <div className="pdp-actions">
              <button className="btn btn-primary" type="button" onClick={quote}>
                Pedir orçamento
              </button>
              <button className="btn btn-line" type="button" onClick={add}>
                {inCart ? "Atualizar no pedido" : "Adicionar ao pedido"}
              </button>
            </div>

            <ul className="pdp-info">
              <li>
                <b>Personalização</b>
                <span>Logo, nome ou @ da empresa nas cores da marca. Mande o arquivo, uma foto ou só o nome: a Marimat prepara a arte.</span>
              </li>
              <li>
                <b>Aprovação</b>
                <span>Você recebe o orçamento com a arte e aprova antes de qualquer impressão.</span>
              </li>
              <li>
                <b>Entrega</b>
                <span>Produção em Embu das Artes. Prazo e entrega combinados no WhatsApp.</span>
              </li>
            </ul>

            {p.segs.length > 0 && (
              <div className="pdp-segs">
                <span>Ideal para</span>
                {p.segs.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSeg(s);
                      goTo("#segmentos");
                    }}
                  >
                    {segLabel(s)}
                  </button>
                ))}
              </div>
            )}

            <a className="pdp-wa" href={waLink(`Olá, Marimat! Tenho uma dúvida sobre o ${p.name}.`)} target="_blank" rel="noopener">
              Dúvida sobre este modelo? Falar no WhatsApp
            </a>
          </div>
        </div>

        <Perks compact />

        <Shelf title="Quem viu também viu" items={related(p)} />
      </div>

      <div className="pdp-sticky">
        <div>
          <b>{brl.format(u)}</b>
          <span>por peça · {qty} un.</span>
        </div>
        <button className="btn btn-line btn-sm" type="button" onClick={add}>
          Adicionar
        </button>
        <button className="btn btn-primary btn-sm" type="button" onClick={quote}>
          Pedir orçamento
        </button>
      </div>
    </main>
  );
}
