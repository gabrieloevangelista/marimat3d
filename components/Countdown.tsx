"use client";

import { useEffect, useState } from "react";
import { CONFIG } from "@/lib/config";

export default function Countdown() {
  const [text, setText] = useState("Brindes de fim de ano");

  useEffect(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const [m, d] = CONFIG.natal.split("-").map(Number);
    const days = Math.round((new Date(now.getFullYear(), m - 1, d).getTime() - now.getTime()) / 86400000);
    if (days > 1) setText(`Faltam ${days} dias para o Natal`);
    else if (days === 1) setText("Falta 1 dia para o Natal");
    else if (days === 0) setText("Hoje é Natal");
  }, []);

  return <p className="kicker">{text}</p>;
}
