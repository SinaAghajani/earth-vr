"use client";

import { getEarthLayer } from "@/lib/earth-data";
import type { EarthLayerId } from "@/types/earth";

interface Props {
  layerId: EarthLayerId;
  onClose: () => void;
}

export default function LayerInfo({ layerId, onClose }: Props) {
  const layer = getEarthLayer(layerId);

  if (!layer) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-5 shadow-2xl backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className="mb-2 block text-xs font-medium"
            style={{ color: layer.color }}
          >
            {layer.englishTitle}
          </span>

          <h2 className="text-xl font-bold text-white">{layer.title}</h2>

          <p className="mt-2 text-sm leading-7 text-slate-300">
            {layer.shortDescription}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="بستن اطلاعات لایه"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
        >
          ✕
        </button>
      </div>

      <div className="my-4 h-px bg-white/10" />

      <p className="text-sm leading-8 text-slate-300">{layer.description}</p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/5 p-3">
          <span className="text-xs text-slate-400">ضخامت</span>
          <p className="mt-2 text-sm font-bold text-white">{layer.thickness}</p>
        </div>

        <div className="rounded-xl bg-white/5 p-3">
          <span className="text-xs text-slate-400">دما</span>
          <p className="mt-2 text-sm font-bold text-white">
            {layer.temperature}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <h3 className="mb-3 text-sm font-bold text-white">دانستنی‌های علمی</h3>

        <ul className="space-y-3">
          {layer.facts.map((fact, index) => (
            <li
              key={index}
              className="flex gap-2 text-sm leading-7 text-slate-300"
            >
              <span style={{ color: layer.color }}>✦</span>
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
