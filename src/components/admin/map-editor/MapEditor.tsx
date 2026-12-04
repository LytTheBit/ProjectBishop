"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type * as Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";
import { DEFAULT_ICON, iconById } from "@/lib/maps/icons";
import { isSafeColor, pinSvg } from "@/lib/maps/pin";
import IconPicker from "./IconPicker";
import {
  allVertices, emptyDoc, moveSharedVertex, parseInput, toBlock, uid,
  type Doc, type EMarker, type ERegion, type ETag, type Pt, type Visibility,
} from "./model";

interface Props {
  images: { name: string; url: string }[];
  notes: { title: string; path: string; unique: boolean }[];
}

type Mode = "select" | "marker" | "region";
type Selection = { kind: "m" | "r"; id: string } | null;

const STORAGE_KEY = "bishop-map-editor-v1";
const DEFAULT_MARKER_COLOR = "#c9302c";
const DEFAULT_REGION_COLOR = "#a8854f";
const colorValue = (c: string | undefined, fallback: string) => (c && /^#[0-9a-f]{6}$/i.test(c) ? c : fallback);

export default function MapEditor({ images, notes }: Props) {
  const [doc, setDoc] = useState<Doc>(emptyDoc);
  const [mode, setMode] = useState<Mode>("select");
  const [selected, setSelected] = useState<Selection>(null);
  const [draft, setDraft] = useState<Pt[]>([]);
  const [viewLayer, setViewLayer] = useState(0);
  const [snapOn, setSnapOn] = useState(true);
  const [snapPx, setSnapPx] = useState(14);
  const [shared, setShared] = useState(true);
  const [activeMarkerTag, setActiveMarkerTag] = useState("Luoghi");
  const [activeRegionTag, setActiveRegionTag] = useState("Regioni");
  const [dims, setDims] = useState<Record<string, { w: number; h: number }>>({});
  const [leafletReady, setLeafletReady] = useState(false);
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState<string>();
  const [filter, setFilter] = useState("");
  const [notice, setNotice] = useState<string>();
  const [copied, setCopied] = useState(false);

  const imageUrl = useMemo(() => new Map(images.map((i) => [i.name.toLowerCase(), i.url])), [images]);
  const urlOf = useCallback((name: string) => imageUrl.get(name.toLowerCase()), [imageUrl]);

  // Latest state for the Leaflet event handlers (registered once).
  const docRef = useRef(doc); docRef.current = doc;
  const modeRef = useRef(mode); modeRef.current = mode;
  const draftRef = useRef(draft); draftRef.current = draft;
  const snapRef = useRef({ on: snapOn, px: snapPx }); snapRef.current = { on: snapOn, px: snapPx };
  const sharedRef = useRef(shared); sharedRef.current = shared;
  const activeRef = useRef({ m: activeMarkerTag, r: activeRegionTag }); activeRef.current = { m: activeMarkerTag, r: activeRegionTag };

  // Coordinate system = pixels of the first base map (as in the viewer).
  const baseLayer = doc.layers.find((l) => !l.overlay);
  const size = baseLayer ? dims[baseLayer.image.toLowerCase()] : undefined;
  const sizeRef = useRef(size); sizeRef.current = size;
  const viewName = doc.layers[Math.min(viewLayer, doc.layers.length - 1)]?.image;
  const viewUrl = viewName ? urlOf(viewName) : undefined;

  const mapEl = useRef<HTMLDivElement>(null);
  const L = useRef<typeof Leaflet | null>(null);
  const map = useRef<Leaflet.Map | null>(null);
  const items = useRef<Leaflet.LayerGroup | null>(null);
  const snapDot = useRef<Leaflet.CircleMarker | null>(null);
  const rubber = useRef<Leaflet.Polyline | null>(null);

  const tagOf = useCallback((kind: "m" | "r", name: string) => docRef.current.tags.find((t) => t.kind === kind && t.name === name), []);

  // ---------- restore / autosave ----------
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Doc;
        if (parsed && Array.isArray(parsed.layers) && Array.isArray(parsed.markers) && Array.isArray(parsed.regions)) {
          setDoc({ ...emptyDoc(), ...parsed });
          setNotice("Ho ripristinato l'ultimo lavoro salvato in questo browser.");
        }
      }
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    } catch { /* storage may be blocked */ }
  }, [doc]);

  // ---------- image sizes ----------
  useEffect(() => {
    doc.layers.forEach((layer) => {
      const key = layer.image.toLowerCase();
      const url = urlOf(layer.image);
      if (!url || dims[key]) return;
      const img = new Image();
      img.onload = () => setDims((d) => ({ ...d, [key]: { w: img.naturalWidth, h: img.naturalHeight } }));
      img.src = url;
    });
  }, [doc.layers, dims, urlOf]);

  // ---------- helpers ----------
  const toLL = useCallback((p: Pt): [number, number] => [(sizeRef.current?.h ?? 0) - p.y, p.x], []);
  const fromLL = useCallback((ll: Leaflet.LatLng): Pt => ({ x: Math.round(ll.lng), y: Math.round((sizeRef.current?.h ?? 0) - ll.lat) }), []);

  /** Nearest existing vertex or point within the snap distance (screen pixels). */
  const snap = useCallback((ll: Leaflet.LatLng, exclude?: Pt): Pt | null => {
    const m = map.current;
    if (!m || !snapRef.current.on) return null;
    const cursor = m.latLngToContainerPoint(ll);
    const candidates = [...allVertices(docRef.current), ...docRef.current.markers.map((k) => ({ x: k.x, y: k.y })), ...draftRef.current];
    let best: Pt | null = null;
    let bestDist = snapRef.current.px;
    for (const c of candidates) {
      if (exclude && Math.abs(c.x - exclude.x) < 0.5 && Math.abs(c.y - exclude.y) < 0.5) continue;
      const d = m.latLngToContainerPoint(toLL(c)).distanceTo(cursor);
      if (d <= bestDist) { best = c; bestDist = d; }
    }
    return best;
  }, [toLL]);

  const finishRegion = useCallback(() => {
    const points = draftRef.current;
    if (points.length < 3) return;
    const region: ERegion = { id: uid(), name: "Nuova regione", tag: activeRef.current.r, points };
    setDoc((d) => ({ ...d, regions: [...d.regions, region] }));
    setSelected({ kind: "r", id: region.id });
    setDraft([]);
  }, []);

  // ---------- Leaflet: build the map ----------
  useEffect(() => {
    if (!mapEl.current || !size || !viewUrl) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    (async () => {
      const Lf = (await import("leaflet")).default;
      if (cancelled || !mapEl.current) return;
      L.current = Lf;
      const bounds: [[number, number], [number, number]] = [[0, 0], [size.h, size.w]];
      const m = Lf.map(mapEl.current, { crs: Lf.CRS.Simple, attributionControl: false, doubleClickZoom: false, minZoom: -10, zoomSnap: 0.1 });
      m.createPane("baseImages").style.zIndex = "200";
      Lf.imageOverlay(viewUrl, bounds, { pane: "baseImages" }).addTo(m);
      m.fitBounds(bounds);
      const fit = m.getBoundsZoom(bounds);
      m.setMinZoom(fit - 2);
      m.setMaxZoom(fit + 5);
      m.setMaxBounds([[-size.h * 0.2, -size.w * 0.2], [size.h * 1.2, size.w * 1.2]]);

      items.current = Lf.layerGroup().addTo(m);
      snapDot.current = Lf.circleMarker([0, 0], { radius: 9, color: "#2e9d4a", weight: 3, fill: false, interactive: false });
      rubber.current = Lf.polyline([], { color: "#f4c542", weight: 2, dashArray: "4 4", interactive: false });

      m.on("click", (e: Leaflet.LeafletMouseEvent) => {
        const current = modeRef.current;
        if (current === "marker") {
          const p = fromLL(e.latlng);
          const marker: EMarker = { id: uid(), name: "Nuovo punto", x: p.x, y: p.y, tag: activeRef.current.m };
          setDoc((d) => ({ ...d, markers: [...d.markers, marker] }));
          setSelected({ kind: "m", id: marker.id });
        } else if (current === "region") {
          const p = snap(e.latlng) ?? fromLL(e.latlng);
          const first = draftRef.current[0];
          if (draftRef.current.length >= 3 && first && m.latLngToContainerPoint(toLL(first)).distanceTo(m.latLngToContainerPoint(toLL(p))) < Math.max(12, snapRef.current.px)) {
            finishRegion();
          } else {
            setDraft((d) => [...d, p]);
          }
        } else {
          setSelected(null);
        }
      });

      m.on("mousemove", (e: Leaflet.LeafletMouseEvent) => {
        if (modeRef.current !== "region") {
          snapDot.current?.remove();
          rubber.current?.remove();
          return;
        }
        const s = snap(e.latlng);
        if (s && snapDot.current) snapDot.current.setLatLng(toLL(s)).addTo(m);
        else snapDot.current?.remove();
        const last = draftRef.current[draftRef.current.length - 1];
        if (last && rubber.current) rubber.current.setLatLngs([toLL(last), s ? toLL(s) : e.latlng]).addTo(m);
        else rubber.current?.remove();
      });

      map.current = m;
      setLeafletReady(true);
      dispose = () => {
        m.remove();
        map.current = null;
        setLeafletReady(false);
      };
    })();

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [size?.w, size?.h, viewUrl]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- Leaflet: draw items ----------
  useEffect(() => {
    const Lf = L.current, m = map.current, layer = items.current;
    if (!leafletReady || !Lf || !m || !layer || !size) return;
    layer.clearLayers();
    const select = mode === "select";

    for (const r of doc.regions) {
      const style = tagOf("r", r.tag);
      const color = r.color ?? style?.color ?? DEFAULT_REGION_COLOR;
      const isSel = selected?.kind === "r" && selected.id === r.id;
      const polygon = Lf.polygon(r.points.map(toLL), {
        color, weight: isSel ? 4 : 2, fillColor: r.fillColor ?? style?.fillColor ?? color, fillOpacity: isSel ? 0.35 : 0.18, interactive: select,
      });
      polygon.on("click", (e) => { Lf.DomEvent.stopPropagation(e); setSelected({ kind: "r", id: r.id }); });
      layer.addLayer(polygon);

      const cx = r.points.reduce((a, p) => a + p.x, 0) / r.points.length;
      const cy = r.points.reduce((a, p) => a + p.y, 0) / r.points.length;
      const text = document.createElement("span");
      text.textContent = r.name;
      layer.addLayer(Lf.marker(toLL({ x: cx, y: cy }), { interactive: false, keyboard: false, icon: Lf.divIcon({ html: text, className: "region-label", iconSize: [0, 0] }) }));

      if (isSel && select) {
        r.points.forEach((p, index) => {
          const handle = Lf.marker(toLL(p), { draggable: true, icon: Lf.divIcon({ className: "vertex-handle", iconSize: [14, 14] }) });
          handle.on("dragend", () => {
            const target = handle.getLatLng();
            const to = snap(target, p) ?? fromLL(target);
            setDoc((d) => (sharedRef.current ? moveSharedVertex(d, p, to) : moveSharedVertex(d, p, to, r.id, index)));
          });
          handle.on("dblclick", (e) => {
            Lf.DomEvent.stop(e);
            setDoc((d) => ({ ...d, regions: d.regions.map((x) => (x.id === r.id && x.points.length > 3 ? { ...x, points: x.points.filter((_, i) => i !== index) } : x)) }));
          });
          layer.addLayer(handle);
        });
      }
    }

    for (const k of doc.markers) {
      const style = tagOf("m", k.tag);
      const color = k.color ?? style?.color ?? DEFAULT_MARKER_COLOR;
      const isSel = selected?.kind === "m" && selected.id === k.id;
      const icon = Lf.divIcon({ html: pinSvg(k.icon ?? style?.icon ?? DEFAULT_ICON, isSafeColor(color) ? color : DEFAULT_MARKER_COLOR), className: isSel ? "map-pin is-selected" : "map-pin", iconSize: [26, 38], iconAnchor: [13, 38] });
      const marker = Lf.marker(toLL(k), { icon, title: k.name, interactive: select, draggable: select && isSel, zIndexOffset: isSel ? 1000 : 0 });
      marker.on("click", (e) => { Lf.DomEvent.stopPropagation(e); setSelected({ kind: "m", id: k.id }); });
      marker.on("dragend", () => {
        const p = fromLL(marker.getLatLng());
        setDoc((d) => ({ ...d, markers: d.markers.map((x) => (x.id === k.id ? { ...x, x: p.x, y: p.y } : x)) }));
      });
      layer.addLayer(marker);
    }

    // Region being drawn.
    if (draft.length > 0) {
      layer.addLayer(Lf.polyline(draft.map(toLL), { color: "#f4c542", weight: 2, dashArray: "4 4", interactive: false }));
      draft.forEach((p, i) =>
        layer.addLayer(Lf.circleMarker(toLL(p), { radius: i === 0 && draft.length >= 3 ? 8 : 4, color: i === 0 && draft.length >= 3 ? "#2e9d4a" : "#f4c542", fillOpacity: 0.9, interactive: false })),
      );
    }
    m.getContainer().style.cursor = mode === "select" ? "" : "crosshair";
  }, [leafletReady, doc, selected, draft, mode, size, tagOf, toLL, fromLL, snap]);

  // ---------- keyboard ----------
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest("input, textarea, select");
      if (e.key === "Enter" && !typing && modeRef.current === "region") { e.preventDefault(); finishRegion(); }
      if (e.key === "Escape") { setDraft([]); setSelected(null); }
      if ((e.key === "Delete" || e.key === "Backspace") && !typing) {
        setSelected((sel) => {
          if (sel) remove(sel);
          return null;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- edits ----------
  const remove = (sel: NonNullable<Selection>) =>
    setDoc((d) => (sel.kind === "m" ? { ...d, markers: d.markers.filter((x) => x.id !== sel.id) } : { ...d, regions: d.regions.filter((x) => x.id !== sel.id) }));
  const patchMarker = (id: string, patch: Partial<EMarker>) => setDoc((d) => ({ ...d, markers: d.markers.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
  const patchRegion = (id: string, patch: Partial<ERegion>) => setDoc((d) => ({ ...d, regions: d.regions.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
  const patchTag = (index: number, patch: Partial<ETag>) => setDoc((d) => ({ ...d, tags: d.tags.map((t, i) => (i === index ? { ...t, ...patch } : t)) }));
  const renameTag = (index: number, name: string) =>
    setDoc((d) => {
      const old = d.tags[index];
      const next = name.trim().slice(0, 40) || old.name;
      return {
        ...d,
        tags: d.tags.map((t, i) => (i === index ? { ...t, name: next } : t)),
        markers: old.kind === "m" ? d.markers.map((k) => (k.tag === old.name ? { ...k, tag: next } : k)) : d.markers,
        regions: old.kind === "r" ? d.regions.map((r) => (r.tag === old.name ? { ...r, tag: next } : r)) : d.regions,
      };
    });
  const addTag = (kind: "m" | "r") =>
    setDoc((d) => {
      const base = kind === "m" ? "Nuovo tag" : "Nuova categoria";
      let name = base, n = 2;
      while (d.tags.some((t) => t.name === name)) name = `${base} ${n++}`;
      return { ...d, tags: [...d.tags, { name, kind }] };
    });
  const removeTag = (index: number) => setDoc((d) => ({ ...d, tags: d.tags.filter((_, i) => i !== index) }));

  const flyTo = (p: Pt) => map.current?.setView(toLL(p), Math.max(map.current.getZoom(), map.current.getMinZoom() + 1.5));

  const setLink = (value: string, apply: (link: string | undefined) => void) => {
    const v = value.trim();
    const hit = notes.find((n) => n.title.toLowerCase() === v.toLowerCase());
    apply(!v ? undefined : hit ? (hit.unique ? `[[${hit.title}]]` : `[[${hit.path}|${hit.title}]]`) : v);
  };

  const block = useMemo(() => (size ? toBlock(doc, size) : ""), [doc, size]);
  const markerTags = doc.tags.filter((t) => t.kind === "m");
  const regionTags = doc.tags.filter((t) => t.kind === "r");
  const marker = selected?.kind === "m" ? doc.markers.find((m) => m.id === selected.id) : undefined;
  const region = selected?.kind === "r" ? doc.regions.find((r) => r.id === selected.id) : undefined;

  const visibilityField = (value: Visibility | undefined, onChange: (v: Visibility) => void) => (
    <label className="field">
      <span className="field-label">Chi lo vede</span>
      <select value={value ?? ""} onChange={(e) => onChange(e.target.value as Visibility)}>
        <option value="">Come la pagina</option>
        <option value="players">Solo Giocatori e Master</option>
        <option value="dm">Solo Master</option>
      </select>
    </label>
  );
  const linkField = (value: string | undefined, apply: (l: string | undefined) => void) => (
    <label className="field">
      <span className="field-label">Collegamento a una pagina</span>
      <input type="text" list="map-notes" defaultValue={value ?? ""} key={value ?? ""} placeholder="Cerca una pagina…" onBlur={(e) => setLink(e.target.value, apply)} />
    </label>
  );

  const q = filter.trim().toLowerCase();
  const tagSelect = (kind: "m" | "r", value: string, onChange: (v: string) => void, defaultName: string) => {
    const names = [...new Set([defaultName, ...doc.tags.filter((t) => t.kind === kind).map((t) => t.name)])];
    return (
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label="Tag">
        {names.map((n) => <option key={n} value={n}>{n}</option>)}
      </select>
    );
  };

  return (
    <div className="map-editor">
      {notice && (
        <p className="notice" role="status">
          {notice} <button type="button" className="link-button" onClick={() => setNotice(undefined)}>ok</button>
        </p>
      )}
      <datalist id="map-notes">{notes.map((n) => <option key={n.path} value={n.title} label={n.path} />)}</datalist>

      <div className="me-toolbar">
        <div className="me-modes" role="radiogroup" aria-label="Strumento">
          {(["select", "marker", "region"] as Mode[]).map((m) => (
            <button key={m} type="button" role="radio" aria-checked={mode === m} aria-pressed={mode === m} className="map-chip" onClick={() => { setMode(m); setDraft([]); }}>
              {m === "select" ? "Seleziona" : m === "marker" ? "＋ Punto" : "＋ Regione"}
            </button>
          ))}
        </div>
        {mode === "marker" && <label className="me-inline">Tag {tagSelect("m", activeMarkerTag, setActiveMarkerTag, "Luoghi")}</label>}
        {mode === "region" && <label className="me-inline">Tag {tagSelect("r", activeRegionTag, setActiveRegionTag, "Regioni")}</label>}
        <label className="me-inline"><input type="checkbox" checked={snapOn} onChange={(e) => setSnapOn(e.target.checked)} /> Aggancia ai vertici</label>
        {snapOn && <label className="me-inline">entro <input type="number" min={4} max={40} value={snapPx} onChange={(e) => setSnapPx(Number(e.target.value) || 14)} style={{ width: "3.5rem" }} /> px</label>}
        <label className="me-inline" title="Quando sposti un vertice condiviso, si muove in tutte le regioni che lo usano."><input type="checkbox" checked={shared} onChange={(e) => setShared(e.target.checked)} /> Sposta i vertici condivisi</label>
        {doc.layers.length > 1 && (
          <label className="me-inline">Sfondo
            <select value={viewLayer} onChange={(e) => setViewLayer(Number(e.target.value))}>
              {doc.layers.map((l, i) => <option key={i} value={i}>{l.label}</option>)}
            </select>
          </label>
        )}
      </div>
      {mode === "region" && (
        <p className="me-hint">
          Clicca per mettere i vertici (si agganciano a quelli già esistenti, anche di altre regioni). Per chiudere: clicca il primo vertice, premi Invio o il pulsante.{" "}
          <button type="button" className="button button-small" disabled={draft.length < 3} onClick={finishRegion}>Chiudi regione ({draft.length})</button>{" "}
          <button type="button" className="button button-small button-secondary" disabled={draft.length === 0} onClick={() => setDraft((d) => d.slice(0, -1))}>Annulla ultimo punto</button>{" "}
          <button type="button" className="button button-small button-secondary" disabled={draft.length === 0} onClick={() => setDraft([])}>Scarta</button>
        </p>
      )}
      {mode === "marker" && <p className="me-hint">Clicca sulla mappa per aggiungere un punto. Poi scegli nome, icona e collegamento nel pannello a destra.</p>}
      {mode === "select" && <p className="me-hint">Clicca un punto o una regione. Trascina un punto per spostarlo; trascina i vertici di una regione per cambiare il confine (doppio clic su un vertice per toglierlo). Canc elimina.</p>}

      <div className="me-layout">
        <div className="me-map">
          {!size ? (
            <p className="notice">Aggiungi almeno un livello di base (sezione «Livelli» a destra) per vedere la mappa.</p>
          ) : (
            <div ref={mapEl} className="map-canvas me-canvas" role="application" aria-label="Editor della mappa" />
          )}
          {size && <p className="hint">Mappa {size.w} × {size.h} px · {doc.markers.length} punti · {doc.regions.length} regioni</p>}
        </div>

        <div className="me-side">
          <details open className="me-section">
            <summary>{marker ? "Punto selezionato" : region ? "Regione selezionata" : "Selezione"}</summary>
            {!marker && !region && <p className="hint">Nessun elemento selezionato.</p>}
            {marker && (
              <div className="me-form">
                <label className="field"><span className="field-label">Nome</span><input type="text" value={marker.name} maxLength={80} onChange={(e) => patchMarker(marker.id, { name: e.target.value })} /></label>
                <label className="field"><span className="field-label">Tag</span>
                  <select value={marker.tag} onChange={(e) => patchMarker(marker.id, { tag: e.target.value })}>
                    {[...new Set(["Luoghi", marker.tag, ...markerTags.map((t) => t.name)])].map((n) => <option key={n}>{n}</option>)}
                  </select>
                </label>
                <div className="field"><span className="field-label">Icona</span>
                  <IconPicker value={marker.icon} resetLabel="Usa l'icona del tag" onChange={(icon) => patchMarker(marker.id, { icon })} />
                </div>
                <div className="field"><span className="field-label">Colore</span>
                  <span className="me-color">
                    <input type="color" value={colorValue(marker.color ?? tagOf("m", marker.tag)?.color, DEFAULT_MARKER_COLOR)} onChange={(e) => patchMarker(marker.id, { color: e.target.value })} />
                    <button type="button" className="link-button" disabled={!marker.color} onClick={() => patchMarker(marker.id, { color: undefined })}>come il tag</button>
                  </span>
                </div>
                <label className="field"><span className="field-label">Nota nel fumetto</span><textarea rows={2} maxLength={300} value={marker.note ?? ""} onChange={(e) => patchMarker(marker.id, { note: e.target.value || undefined })} /></label>
                {linkField(marker.link, (link) => patchMarker(marker.id, { link }))}
                {visibilityField(marker.visibility, (visibility) => patchMarker(marker.id, { visibility }))}
                <p className="me-row">
                  <button type="button" className="button button-small button-secondary" onClick={() => flyTo(marker)}>Vai al punto</button>
                  <button type="button" className="button button-small button-secondary" onClick={() => { remove({ kind: "m", id: marker.id }); setSelected(null); }}>Elimina</button>
                </p>
              </div>
            )}
            {region && (
              <div className="me-form">
                <label className="field"><span className="field-label">Nome</span><input type="text" value={region.name} maxLength={80} onChange={(e) => patchRegion(region.id, { name: e.target.value })} /></label>
                <label className="field"><span className="field-label">Tag</span>
                  <select value={region.tag} onChange={(e) => patchRegion(region.id, { tag: e.target.value })}>
                    {[...new Set(["Regioni", region.tag, ...regionTags.map((t) => t.name)])].map((n) => <option key={n}>{n}</option>)}
                  </select>
                </label>
                <div className="field"><span className="field-label">Colori</span>
                  <span className="me-color">
                    Bordo <input type="color" value={colorValue(region.color ?? tagOf("r", region.tag)?.color, DEFAULT_REGION_COLOR)} onChange={(e) => patchRegion(region.id, { color: e.target.value })} />
                    Riempimento <input type="color" value={colorValue(region.fillColor ?? tagOf("r", region.tag)?.fillColor ?? region.color ?? tagOf("r", region.tag)?.color, DEFAULT_REGION_COLOR)} onChange={(e) => patchRegion(region.id, { fillColor: e.target.value })} />
                    <button type="button" className="link-button" disabled={!region.color && !region.fillColor} onClick={() => patchRegion(region.id, { color: undefined, fillColor: undefined })}>come il tag</button>
                  </span>
                </div>
                <label className="field"><span className="field-label">Nota nel fumetto</span><textarea rows={2} maxLength={300} value={region.note ?? ""} onChange={(e) => patchRegion(region.id, { note: e.target.value || undefined })} /></label>
                {linkField(region.link, (link) => patchRegion(region.id, { link }))}
                {visibilityField(region.visibility, (visibility) => patchRegion(region.id, { visibility }))}
                <p className="hint">{region.points.length} vertici</p>
                <p className="me-row">
                  <button type="button" className="button button-small button-secondary" onClick={() => flyTo(region.points[0])}>Vai alla regione</button>
                  <button type="button" className="button button-small button-secondary" onClick={() => { remove({ kind: "r", id: region.id }); setSelected(null); }}>Elimina</button>
                </p>
              </div>
            )}
          </details>

          <details open className="me-section">
            <summary>Elementi ({doc.markers.length + doc.regions.length})</summary>
            <input type="search" placeholder="Filtra per nome o tag…" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filtra elementi" />
            <ul className="me-list">
              {doc.markers.filter((k) => !q || `${k.name} ${k.tag}`.toLowerCase().includes(q)).map((k) => (
                <li key={k.id}><button type="button" aria-pressed={selected?.id === k.id} onClick={() => { setMode("select"); setSelected({ kind: "m", id: k.id }); flyTo(k); }}>
                  <span className="me-swatch" style={{ background: k.color ?? tagOf("m", k.tag)?.color ?? DEFAULT_MARKER_COLOR }} /> {k.name} <em>{k.tag}</em>
                </button></li>
              ))}
              {doc.regions.filter((r) => !q || `${r.name} ${r.tag}`.toLowerCase().includes(q)).map((r) => (
                <li key={r.id}><button type="button" aria-pressed={selected?.id === r.id} onClick={() => { setMode("select"); setSelected({ kind: "r", id: r.id }); flyTo(r.points[0]); }}>
                  <span className="me-swatch is-region" style={{ borderColor: r.color ?? tagOf("r", r.tag)?.color ?? DEFAULT_REGION_COLOR }} /> {r.name} <em>{r.tag}</em>
                </button></li>
              ))}
            </ul>
          </details>

          <details className="me-section">
            <summary>Tag e stile</summary>
            <p className="hint">Un tag raggruppa gli elementi: sulla mappa ha un pulsante per mostrarli o nasconderli. Icona e colore del tag valgono per tutti i suoi elementi, salvo scelte diverse.</p>
            {(["m", "r"] as const).map((kind) => (
              <div key={kind}>
                <h4>{kind === "m" ? "Tag dei punti" : "Tag delle regioni"}</h4>
                {doc.tags.map((t, i) => t.kind !== kind ? null : (
                  <div key={i} className="me-tag">
                    <input type="text" defaultValue={t.name} aria-label="Nome del tag" maxLength={40} onBlur={(e) => renameTag(i, e.target.value)} />
                    <input type="color" aria-label="Colore" value={colorValue(t.color, kind === "m" ? DEFAULT_MARKER_COLOR : DEFAULT_REGION_COLOR)} onChange={(e) => patchTag(i, { color: e.target.value })} />
                    {kind === "r" && <input type="color" aria-label="Riempimento" value={colorValue(t.fillColor ?? t.color, DEFAULT_REGION_COLOR)} onChange={(e) => patchTag(i, { fillColor: e.target.value })} />}
                    <button type="button" className="link-button" onClick={() => removeTag(i)} aria-label={`Elimina il tag ${t.name}`}>✕</button>
                    {kind === "m" && (
                      <details className="me-tag-icon"><summary>Icona: {iconById(t.icon ?? DEFAULT_ICON).label}</summary>
                        <IconPicker value={t.icon} resetLabel="Icona predefinita" onChange={(icon) => patchTag(i, { icon })} />
                      </details>
                    )}
                  </div>
                ))}
                <button type="button" className="button button-small button-secondary" onClick={() => addTag(kind)}>＋ Tag</button>
              </div>
            ))}
          </details>

          <details open={doc.layers.length === 0} className="me-section">
            <summary>Livelli ({doc.layers.length})</summary>
            <p className="hint">Il primo livello di base dà le dimensioni e le coordinate. Gli altri livelli di base si scambiano (geografica, politica, clima…); un livello «sovrapposto» si accende sopra, semitrasparente (temperature, rotte…). Devono avere le stesse proporzioni.</p>
            {images.length === 0 && <p className="notice notice-error">Non trovo immagini in public/img/user. Copiale lì (npm run copy-images) e riavvia.</p>}
            {doc.layers.map((l, i) => (
              <div key={i} className="me-layer">
                <input type="text" value={l.label} maxLength={40} aria-label="Nome del livello" onChange={(e) => setDoc((d) => ({ ...d, layers: d.layers.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)) }))} />
                <select value={l.image} aria-label="Immagine" onChange={(e) => setDoc((d) => ({ ...d, layers: d.layers.map((x, j) => (j === i ? { ...x, image: e.target.value } : x)) }))}>
                  {!images.some((im) => im.name.toLowerCase() === l.image.toLowerCase()) && <option value={l.image}>{l.image} (non trovata)</option>}
                  {images.map((im) => <option key={im.url} value={im.name}>{im.name}</option>)}
                </select>
                <label className="me-inline"><input type="checkbox" checked={l.overlay} onChange={(e) => setDoc((d) => ({ ...d, layers: d.layers.map((x, j) => (j === i ? { ...x, overlay: e.target.checked, opacity: e.target.checked ? 0.6 : 1 } : x)) }))} /> sovrapposto</label>
                {l.overlay && <input type="range" min={0.1} max={1} step={0.05} value={l.opacity} aria-label="Opacità" onChange={(e) => setDoc((d) => ({ ...d, layers: d.layers.map((x, j) => (j === i ? { ...x, opacity: Number(e.target.value) } : x)) }))} />}
                <button type="button" className="link-button" onClick={() => setDoc((d) => ({ ...d, layers: d.layers.filter((_, j) => j !== i) }))} aria-label="Rimuovi il livello">✕</button>
              </div>
            ))}
            <button type="button" className="button button-small button-secondary" disabled={images.length === 0}
              onClick={() => setDoc((d) => ({ ...d, layers: [...d.layers, { label: d.layers.length ? `Livello ${d.layers.length + 1}` : "Mappa", image: images[0].name, overlay: false, opacity: 1 }] }))}>＋ Livello</button>
            <label className="field"><span className="field-label">Zoom indietro consentito (livelli oltre l&apos;adattamento allo schermo)</span>
              <input type="number" min={0} max={4} step={0.5} value={doc.zoomOut} onChange={(e) => setDoc((d) => ({ ...d, zoomOut: Math.min(4, Math.max(0, Number(e.target.value) || 0)) }))} />
            </label>
          </details>

          <details open className="me-section">
            <summary>Esporta / importa</summary>
            <p className="hint">Copia il blocco e incollalo nella nota (in Obsidian). Il blocco viene salvato anche in questo browser mentre lavori.</p>
            <textarea readOnly rows={8} value={block || "Aggiungi un livello di base per generare il blocco."} className="me-output" aria-label="Blocco mappa" />
            <p className="me-row">
              <button type="button" className="button button-small" disabled={!block}
                onClick={async () => { try { await navigator.clipboard.writeText(block); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); } }}>
                {copied ? "Copiato ✓" : "Copia il blocco"}
              </button>
              <button type="button" className="button button-small button-secondary"
                onClick={() => { if (confirm("Cancellare tutto e ricominciare?")) { setDoc(emptyDoc()); setSelected(null); setDraft([]); } }}>Ricomincia</button>
            </p>
            <label className="field"><span className="field-label">Importa un blocco esistente (sostituisce il lavoro attuale; legge anche il vecchio formato con &lt;script id=&quot;map-data&quot;&gt;)</span>
              <textarea rows={4} value={importText} onChange={(e) => setImportText(e.target.value)} />
            </label>
            {importError && <p className="notice notice-error" role="alert">{importError}</p>}
            <button type="button" className="button button-small button-secondary" disabled={!importText.trim()}
              onClick={() => {
                const result = parseInput(importText);
                if (!result.ok) return setImportError(result.error);
                setImportError(undefined);
                setDoc(result.value.doc);
                const w = result.value.width, h = result.value.height;
                const first = result.value.doc.layers.find((l) => !l.overlay);
                if (first && w && h) setDims((d) => (d[first.image.toLowerCase()] ? d : { ...d, [first.image.toLowerCase()]: { w, h } }));
                setSelected(null); setDraft([]); setImportText("");
                setNotice("Importato. Se la mappa non compare, controlla che le immagini dei livelli siano in public/img/user.");
              }}>Importa</button>
          </details>
        </div>
      </div>
    </div>
  );
}
