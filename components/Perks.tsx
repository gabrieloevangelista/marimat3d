import { BoxIcon, BrushIcon, PinIcon, WhatsIcon } from "./Icons";

const PERKS = [
  { icon: <BrushIcon />, t: "Arte para aprovar", d: "Você vê a peça antes da impressão" },
  { icon: <BoxIcon />, t: "Embalado individualmente", d: "Cada brinde com saquinho e cartão" },
  { icon: <WhatsIcon />, t: "Pedido pelo WhatsApp", d: "Monte o pedido e envie para a Marimat" },
  { icon: <PinIcon />, t: "Feito em Embu das Artes", d: "Produção própria em impressão 3D" },
];

export default function Perks({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`perks ${compact ? "compact" : ""}`}>
      {PERKS.map((p) => (
        <li key={p.t}>
          {p.icon}
          <p>
            <b>{p.t}</b>
            <span>{p.d}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
