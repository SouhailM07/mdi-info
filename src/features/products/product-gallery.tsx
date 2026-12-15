"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const images = product.images.length ? product.images : [product.image];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/3] overflow-hidden border border-border bg-surface-2">
        <Image
          src={images[active]}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
        />
        <span className="absolute bottom-3 start-3 rounded-[2px] bg-background/85 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-foreground backdrop-blur">
          {active + 1} / {images.length}
        </span>
      </div>
      {images.length > 1 ? (
        <div className="flex gap-3">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`${product.name} — image ${index + 1}`}
              aria-pressed={active === index}
              className={cn(
                "relative aspect-square w-20 shrink-0 overflow-hidden border transition-colors",
                active === index ? "border-primary" : "border-border hover:border-muted-foreground",
              )}
            >
              <Image src={image} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
