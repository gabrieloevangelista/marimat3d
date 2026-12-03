"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
};

/* Caixa com ghost load: o brilho cinza fica até a imagem terminar de carregar. */
export default function GhostImage({ src, alt, sizes, className = "", priority, style }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = box.current?.querySelector("img");
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div ref={box} className={`sk ${loaded ? "loaded" : ""} ${className}`.trim()} style={style}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </div>
  );
}
