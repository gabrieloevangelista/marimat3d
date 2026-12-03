"use client";

import { useCart } from "./Cart";

export default function OpenCartButton({ children }: { children: React.ReactNode }) {
  const { open } = useCart();
  return (
    <button className="btn btn-primary" type="button" onClick={open}>
      {children}
    </button>
  );
}
