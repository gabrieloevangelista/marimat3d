"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getLenis } from "@/lib/lenis";

/* Estado da vitrine compartilhado entre topo, segmentos e loja: segmento ativo e busca. */
type ShopCtx = {
  seg: string;
  setSeg: (id: string) => void;
  q: string;
  setQ: (q: string) => void;
  goTo: (hash: string) => void;
};

const Ctx = createContext<ShopCtx | null>(null);
export const useShop = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useShop fora do ShopProvider");
  return c;
};

export function ShopProvider({ children }: { children: ReactNode }) {
  const [seg, setSeg] = useState("todos");
  const [q, setQ] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  /* Rola até uma seção da página inicial; em outra página, navega para ela. */
  const goTo = useCallback(
    (hash: string) => {
      if (pathname !== "/") {
        router.push("/" + hash);
        return;
      }
      const el = document.querySelector(hash) as HTMLElement | null;
      if (!el) return;
      const l = getLenis();
      if (l) l.scrollTo(el, { offset: -128 });
      else el.scrollIntoView({ behavior: "smooth" });
    },
    [pathname, router]
  );

  const value = useMemo(() => ({ seg, setSeg, q, setQ, goTo }), [seg, q, goTo]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
