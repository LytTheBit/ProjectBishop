"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { MapConfig } from "@/lib/maps/types";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => <p className="hint">Carico la mappa…</p>,
});

/**
 * The page text is server-rendered HTML with an empty placeholder for every map.
 * This mounts the interactive maps into those placeholders.
 */
export default function ArticleEmbeds({ maps }: { maps: MapConfig[] }) {
  const [hosts, setHosts] = useState<Map<number, HTMLElement>>(new Map());

  useEffect(() => {
    const found = new Map<number, HTMLElement>();
    document.querySelectorAll<HTMLElement>('[data-embed="map"]').forEach((node) => {
      const index = Number(node.dataset.index);
      if (Number.isInteger(index)) found.set(index, node);
    });
    setHosts(found);
  }, [maps]);

  return (
    <>
      {maps.map((config, i) => {
        const host = hosts.get(i);
        return host ? createPortal(<MapView config={config} />, host, `map-${i}`) : null;
      })}
    </>
  );
}
