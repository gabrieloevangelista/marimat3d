"use client";

import type { ReactNode } from "react";
import { CartProvider } from "./Cart";
import { ShopProvider } from "./Shop";
import SmoothScroll from "./SmoothScroll";
import Header from "./Header";
import Footer from "./Footer";
import TabBar from "./TabBar";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ShopProvider>
      <CartProvider>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
        <TabBar />
      </CartProvider>
    </ShopProvider>
  );
}
