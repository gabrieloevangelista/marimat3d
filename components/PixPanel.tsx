"use client";

import { useEffect, useMemo, useState } from "react";
import { CONFIG } from "@/lib/config";
import { pixPayload } from "@/lib/pix";
import { brl } from "@/lib/products";

export default function PixPanel({ total, onCopied }: { total: number; onCopied: (msg: string) => void }) {
  const [open, setOpen] = useState(false);
  const [qr, setQr] = useState("");

  /* Com preços provisórios o valor não vai no QR: o cliente digita o valor combinado. */
  const valor = CONFIG.pricesPlaceholder ? undefined : total;
  const payload = useMemo(() => pixPayload({ ...CONFIG.pix, valor }), [valor]);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    import("qrcode").then((Q) =>
      Q.toDataURL(payload, { width: 360, margin: 1, errorCorrectionLevel: "M", color: { dark: "#0d1530", light: "#ffffff" } }).then((url) => {
        if (alive) setQr(url);
      })
    );
    return () => {
      alive = false;
    };
  }, [open, payload]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(payload);
      onCopied("Código Pix copiado.");
    } catch {
      window.prompt("Copie o código Pix:", payload);
    }
  };

  return (
    <div className="pix">
      <button className="pix-toggle" type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span>Pagar com Pix</span>
        <span className="pix-chev" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="pix-body">
          <div className="pix-qr">{qr ? <img src={qr} alt="QR Code Pix" width={180} height={180} /> : <span className="sk" />}</div>
          <div className="pix-info">
            <p>
              Abra o app do seu banco, escolha Pix e leia o QR Code ou use o código copia e cola.
            </p>
            <p className="pix-meta">
              Chave (telefone): <b>{CONFIG.pix.chave}</b>
              <br />
              {valor ? (
                <>Valor: <b>{brl.format(valor)}</b></>
              ) : (
                "Digite o valor combinado com a Marimat."
              )}
            </p>
            <button className="btn btn-line btn-sm" type="button" onClick={copy}>
              Copiar código Pix
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
