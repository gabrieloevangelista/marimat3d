import type Lenis from "lenis";

/* Instância única do Lenis, usada para pausar a rolagem quando o pedido está aberto. */
let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { instance = l; };
export const getLenis = () => instance;
