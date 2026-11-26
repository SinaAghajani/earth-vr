"use client";

import { EARTH_LAYERS, type EarthLayerId } from "@/lib/earth-data";

type Props = {
  selectedLayer: EarthLayerId | null;
  onSelect: (id: EarthLayerId) => void;
  visible?: boolean;
};

export default function LayerNavigation({
  selectedLayer,
  onSelect,
  visible = true,
}: Props) {
  if (!visible) return null;

  return (
    <>
      {/* Desktop */}
      <nav
        aria-label="انتخاب لایه زمین"
        className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 md:flex"
      >
        {EARTH_LAYERS.map((layer, index) => {
          const selected = selectedLayer === layer.id;

          return (
            <button
              key={layer.id}
              onClick={() => onSelect(layer.id)}
              aria-pressed={selected}
              className={[
                "flex items-center gap-3 rounded-xl border px-4 py-3",
                "text-sm text-white backdrop-blur-xl transition",
                selected
                  ? "border-white/30 bg-white/15"
                  : "border-white/10 bg-slate-950/70 hover:bg-white/10",
              ].join(" ")}
            >
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: layer.color }}
              />

              <span>{layer.title}</span>

              <span className="text-xs text-slate-500">{index + 1}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile */}
      <nav
        aria-label="انتخاب لایه زمین"
        className="absolute bottom-24 left-1/2 z-20 flex max-w-[calc(100%-16px)] -translate-x-1/2 gap-2 overflow-x-auto md:hidden"
      >
        {EARTH_LAYERS.map((layer) => {
          const selected = selectedLayer === layer.id;

          return (
            <button
              key={layer.id}
              onClick={() => onSelect(layer.id)}
              aria-pressed={selected}
              className={[
                "flex shrink-0 items-center gap-1.5 rounded-full",
                "border px-3 py-2 text-xs text-white backdrop-blur-xl",
                selected
                  ? "border-white/30 bg-white/20"
                  : "border-white/10 bg-slate-950/85",
              ].join(" ")}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: layer.color }}
              />

              {layer.title}
            </button>
          );
        })}
      </nav>
    </>
  );
}
