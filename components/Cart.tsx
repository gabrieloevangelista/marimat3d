"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { CONFIG } from "@/lib/config";
import { ALL_PRODUCTS, brl, clampQty, lineTotal, unitPrice } from "@/lib/products";
import { getLenis } from "@/lib/lenis";
import QtyStepper from "./QtyStepper";
import PixPanel from "./PixPanel";
import { CheckIcon } from "./Icons";

type CartCtx = {
  items: Record<string, number>;
  count: number;
  total: number;
  has: (id: string) => boolean;
  toggle: (id: string, qty: number) => void;
  upsert: (id: string, qty: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  addAndOpen: (id: string, qty: number, note?: string) => void;
  open: () => void;
  notify: (msg: string) => void;
};

const Ctx = createContext<CartCtx | null>(null);
export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart fora do CartProvider");
  return c;
};

const byId = (id: string) => ALL_PRODUCTS.find((p) => p.id === id)!;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [isOpen, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const loaded = useRef(false);
  const [toast, setToast] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const tt = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const [empresa, setEmpresa] = useState("");
  const [nome, setNome] = useState("");
  const [obs, setObs] = useState("");
  const [cep, setCep] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [compl, setCompl] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");
  const [cepState, setCepState] = useState<"idle" | "loading" | "ok" | "erro">("idle");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("marimat:contato") || "{}");
      if (saved.empresa) setEmpresa(saved.empresa);
      if (saved.nome) setNome(saved.nome);
      if (saved.cep) setCep(saved.cep);
      if (saved.rua) setRua(saved.rua);
      if (saved.numero) setNumero(saved.numero);
      if (saved.compl) setCompl(saved.compl);
      if (saved.bairro) setBairro(saved.bairro);
      if (saved.cidade) setCidade(saved.cidade);
      if (saved.uf) setUf(saved.uf);
      if (saved.cep && saved.cep.replace(/\D/g, "").length === 8) setCepState("ok");
    } catch {}
  }, []);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("marimat:pedido") || "{}");
      if (saved && typeof saved === "object") {
        const ok: Record<string, number> = {};
        for (const k of Object.keys(saved)) if (ALL_PRODUCTS.some((p) => p.id === k)) ok[k] = clampQty(saved[k]);
        setItems(ok);
      }
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem("marimat:pedido", JSON.stringify(items));
    } catch {}
  }, [items]);
  useEffect(() => {
    try {
      localStorage.setItem("marimat:contato", JSON.stringify({ empresa, nome, cep, rua, numero, compl, bairro, cidade, uf }));
    } catch {}
  }, [empresa, nome, cep, rua, numero, compl, bairro, cidade, uf]);

  const onCep = async (raw: string) => {
    const d = raw.replace(/\D/g, "").slice(0, 8);
    setCep(d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d);
    if (d.length < 8) {
      setCepState("idle");
      return;
    }
    setCepState("loading");
    try {
      const r = await fetch(`https://viacep.com.br/ws/${d}/json/`);
      const j = await r.json();
      if (j.erro) throw new Error("cep");
      setRua(j.logradouro || "");
      setBairro(j.bairro || "");
      setCidade(j.localidade || "");
      setUf(j.uf || "");
      setCepState("ok");
    } catch {
      setCepState("erro");
    }
  };

  const cepDigits = cep.replace(/\D/g, "");
  const addressOk = cepDigits.length === 8 && cepState !== "loading" && !!rua.trim() && !!numero.trim() && !!cidade.trim();

  const ids = Object.keys(items);
  const count = ids.length;
  const total = ids.reduce((t, id) => t + lineTotal(byId(id), items[id]), 0);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setToastOn(true);
    clearTimeout(tt.current);
    tt.current = setTimeout(() => setToastOn(false), 2200);
  }, []);

  const toggle = useCallback((id: string, qty: number) => {
    setItems((cur) => {
      const next = { ...cur };
      if (id in next) delete next[id];
      else next[id] = clampQty(qty);
      return next;
    });
  }, []);
  const upsert = useCallback((id: string, qty: number) => {
    setItems((cur) => ({ ...cur, [id]: clampQty(qty) }));
  }, []);
  const setQty = useCallback((id: string, qty: number) => {
    setItems((cur) => (id in cur ? { ...cur, [id]: clampQty(qty) } : cur));
  }, []);
  const remove = useCallback((id: string) => {
    setItems((cur) => {
      const next = { ...cur };
      delete next[id];
      return next;
    });
  }, []);

  const open = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement;
    setStep(1);
    setOpen(true);
  }, []);
  const addAndOpen = useCallback((id: string, qty: number, note?: string) => {
    setItems((cur) => (id in cur ? cur : { ...cur, [id]: clampQty(qty) }));
    setStep(1);
    if (note) {
      setObs((cur) => (cur.trim() ? cur : note));
    }
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (!count) setStep(1);
  }, [count]);

  useEffect(() => {
    document.body.classList.toggle("open", isOpen);
    const l = getLenis();
    if (isOpen) {
      l?.stop();
      closeBtn.current?.focus();
    } else l?.start();
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const message = () => {
    let t = "Olá, Marimat! Quero um orçamento de brindes de fim de ano.\n";
    if (empresa.trim()) t += "\nEmpresa: " + empresa.trim();
    if (nome.trim()) t += "\nContato: " + nome.trim();
    t +=
      "\n\nItens:\n" +
      ids
        .map((id) => {
          const p = byId(id);
          const q = items[id];
          return "- " + p.name + ": " + q + " un." + (CONFIG.pricesPlaceholder ? "" : " (" + brl.format(unitPrice(p, q)) + " por peça)");
        })
        .join("\n");
    if (!CONFIG.pricesPlaceholder) t += "\n\nEstimativa do site: " + brl.format(total);
    t +=
      "\n\nEntrega: " +
      [rua.trim() + ", " + numero.trim() + (compl.trim() ? " - " + compl.trim() : ""), bairro.trim(), cidade.trim() + (uf ? "/" + uf : "")]
        .filter(Boolean)
        .join(" - ") +
      " (CEP " + cep + ")";
    if (obs.trim()) t += "\n\nObservações: " + obs.trim();
    return t;
  };

  const send = async () => {
    if (!count || !addressOk) return;
    const msg = message();
    if (CONFIG.whatsapp) {
      window.open("https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      return;
    }
    try {
      await navigator.clipboard.writeText(msg);
      notify("Pedido copiado. Cole na conversa do Instagram.");
    } catch {
      window.prompt("Copie o pedido e cole na conversa:", msg);
    }
    window.open("https://ig.me/m/" + CONFIG.instagram, "_blank", "noopener");
  };

  const value = useMemo<CartCtx>(
    () => ({ items, count, total, has: (id) => id in items, toggle, upsert, setQty, remove, addAndOpen, open, notify }),
    [items, count, total, toggle, upsert, setQty, remove, addAndOpen, open, notify]
  );

  return (
    <Ctx.Provider value={value}>
      {children}

      <div className="shade" onClick={close} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Meu pedido" aria-hidden={!isOpen} data-lenis-prevent>
        <header>
          <h2>Meu pedido</h2>
          <button ref={closeBtn} className="x" type="button" onClick={close} aria-label="Fechar">
            &times;
          </button>
        </header>
        {count > 0 && (
          <ol className="csteps" aria-label="Etapas do pedido">
            {["Modelos", "Empresa e entrega", "Revisão"].map((t, i) => {
              const n = i + 1;
              const can = n === 1 || (n === 2 && count > 0) || (n === 3 && addressOk);
              return (
                <li key={t} className={n === step ? "on" : n < step ? "ok" : ""}>
                  <button type="button" disabled={!can} onClick={() => setStep(n)} aria-current={n === step ? "step" : undefined}>
                    <i>{n < step ? "✓" : n}</i>
                    {t}
                  </button>
                </li>
              );
            })}
          </ol>
        )}
        <div className="dbody">
          {step === 1 &&
            (!count ? (
              <div className="empty">
                Nenhum modelo no pedido ainda.
                <br />
                Escolha os brindes na loja e volte aqui.
              </div>
            ) : (
              ids.map((id) => {
                const p = byId(id);
                const q = items[id];
                return (
                  <div className="line" key={id}>
                    <Image src={p.img} alt="" width={56} height={56} sizes="56px" />
                    <div>
                      <b>{p.name}</b>
                      <small>
                        {brl.format(unitPrice(p, q))} por peça &middot; {brl.format(lineTotal(p, q))}
                      </small>
                      <button className="rm" type="button" onClick={() => remove(id)}>
                        Remover
                      </button>
                    </div>
                    <QtyStepper value={q} label="Quantidade" onChange={(v) => setQty(id, v)} />
                  </div>
                );
              })
            ))}
          {step === 2 && (
          <form className="form" onSubmit={(e) => { e.preventDefault(); if (addressOk) setStep(3); }} autoComplete="on">
            <label htmlFor="f-empresa">
              Empresa
              <input id="f-empresa" name="organization" className="f" type="text" value={empresa} onChange={(e) => setEmpresa(e.target.value)} autoComplete="organization" enterKeyHint="next" placeholder="Nome da empresa" />
            </label>
            <label htmlFor="f-nome">
              Seu nome
              <input id="f-nome" name="name" className="f" type="text" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" enterKeyHint="next" placeholder="Quem vai falar com a Marimat" />
            </label>
            <div className="addr">
              <p className="addr-title">Endereço de entrega</p>
              <label htmlFor="f-cep">
                CEP
                <input id="f-cep" name="postal-code" className="f" type="text" inputMode="numeric" value={cep} onChange={(e) => onCep(e.target.value)} autoComplete="postal-code" placeholder="00000-000" maxLength={9} />
                <span className={`cep-note ${cepState}`} aria-live="polite">
                  {cepState === "loading" && "Buscando endereço..."}
                  {cepState === "ok" && "Endereço encontrado. Confira e informe o número."}
                  {cepState === "erro" && "CEP não encontrado. Preencha o endereço abaixo."}
                </span>
              </label>
              <label htmlFor="f-rua">
                Rua
                <input id="f-rua" name="address-line1" className="f" type="text" value={rua} onChange={(e) => setRua(e.target.value)} autoComplete="address-line1" />
              </label>
              <div className="row row-num">
                <label htmlFor="f-num">
                  Número
                  <input id="f-num" name="numero" className="f" type="text" inputMode="numeric" value={numero} onChange={(e) => setNumero(e.target.value)} autoComplete="off" />
                </label>
                <label htmlFor="f-compl">
                  Complemento
                  <input id="f-compl" name="address-line2" className="f" type="text" value={compl} onChange={(e) => setCompl(e.target.value)} autoComplete="address-line2" placeholder="Sala, bloco (opcional)" />
                </label>
              </div>
              <label htmlFor="f-bairro">
                Bairro
                <input id="f-bairro" name="bairro" className="f" type="text" value={bairro} onChange={(e) => setBairro(e.target.value)} autoComplete="address-level3" />
              </label>
              <div className="row row-city">
                <label htmlFor="f-cidade">
                  Cidade
                  <input id="f-cidade" name="address-level2" className="f" type="text" value={cidade} onChange={(e) => setCidade(e.target.value)} autoComplete="address-level2" />
                </label>
                <label htmlFor="f-uf">
                  UF
                  <input id="f-uf" name="address-level1" className="f" type="text" value={uf} onChange={(e) => setUf(e.target.value.toUpperCase().slice(0, 2))} autoComplete="address-level1" maxLength={2} />
                </label>
              </div>
            </div>
            <label htmlFor="f-obs">
              Observações
              <textarea id="f-obs" name="observacoes" className="f" value={obs} onChange={(e) => setObs(e.target.value)} autoComplete="off" placeholder="Cores, prazo desejado, nome nas peças..." />
            </label>
          </form>
          )}
          {step === 3 && (
            <div className="review">
              <div className="rv-block">
                <div className="rv-h">
                  <b>Modelos</b>
                  <button type="button" onClick={() => setStep(1)}>Alterar</button>
                </div>
                {ids.map((id) => (
                  <div className="rv-row" key={id}>
                    <span>{items[id]} un. {byId(id).name}</span>
                    <span>{brl.format(lineTotal(byId(id), items[id]))}</span>
                  </div>
                ))}
              </div>
              <div className="rv-block">
                <div className="rv-h">
                  <b>Empresa e entrega</b>
                  <button type="button" onClick={() => setStep(2)}>Alterar</button>
                </div>
                <p>
                  {[empresa.trim(), nome.trim()].filter(Boolean).join(" · ") || "Empresa não informada"}
                  <br />
                  {rua.trim()}, {numero.trim()}
                  {compl.trim() ? " - " + compl.trim() : ""}
                  <br />
                  {[bairro.trim(), cidade.trim() + (uf ? "/" + uf : "")].filter(Boolean).join(" - ")} · CEP {cep}
                </p>
                {obs.trim() && <p className="rv-obs">{obs.trim()}</p>}
              </div>
              <PixPanel total={total} onCopied={notify} />
            </div>
          )}
        </div>
        <div className="dfoot">
          {count > 0 && (
            <div className="sum">
              <span>Total estimado</span>
              <b>{brl.format(total)}</b>
            </div>
          )}
          {step === 1 && (
            <button className="btn btn-primary" type="button" disabled={!count} onClick={() => setStep(2)}>
              Continuar
            </button>
          )}
          {step === 2 && (
            <>
              <button className="btn btn-primary" type="button" disabled={!addressOk} onClick={() => setStep(3)}>
                Revisar pedido
              </button>
              {!addressOk && <p className="hint warn">Informe o CEP e o número da entrega para continuar.</p>}
            </>
          )}
          {step === 3 && (
            <>
              <button className="btn btn-primary btn-wa" type="button" disabled={!count || !addressOk} onClick={send}>
                Enviar pedido no WhatsApp
              </button>
              <p className="hint">
                {CONFIG.whatsapp
                  ? "O pedido abre no WhatsApp da Marimat, pronto para enviar. O orçamento final vem com a arte para aprovar."
                  : "O pedido é copiado e a conversa da Marimat abre no Instagram. Cole o texto e envie."}
              </p>
            </>
          )}
        </div>
      </aside>
      <div className={`toast ${toastOn ? "show" : ""}`} role="status">
        <CheckIcon />
        <span>{toast}</span>
      </div>
    </Ctx.Provider>
  );
}
