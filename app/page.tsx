"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import LayerNavigation from "@/components/ui/LayerNavigation";
import MissionIntro from "@/components/ui/MissionIntro";
import LayerInfo from "@/components/experience/LayerInfo";
import BackgroundMusic from "@/components/shared/BackgroundMusic";

import { useJourney } from "@/hooks/useJourney";
import { getEarthLayer } from "@/lib/earth-data";
import { getJourneyStation } from "@/lib/journey-data";

import type { EarthLayerId } from "@/types/earth";
import CopyrightFooter from "@/components/ui/CopyrightFooter";

const EarthScene = dynamic(() => import("@/components/experience/EarthScene"), {
  ssr: false,
});

export default function Home() {
  const [selectedLayer, setSelectedLayer] = useState<EarthLayerId | null>(null);

  const [exploded, setExploded] = useState(false);

  const [isPanelOpen, setIsPanelOpen] = useState(true);

  const journey = useJourney();

  const currentStation = getJourneyStation(journey.stage);

  const currentLayer = currentStation
    ? getEarthLayer(currentStation.layerId)
    : undefined;

  const startJourney = () => {
    setSelectedLayer(null);
    setExploded(false);
    setIsPanelOpen(true);
    journey.start();
  };

  const exitJourney = () => {
    setSelectedLayer(null);
    setExploded(false);
    setIsPanelOpen(true);
    journey.exit();
  };

  const handleLayerSelect = (layer: EarthLayerId) => {
    setSelectedLayer(layer);
    setIsPanelOpen(true);
  };

  const panelTitle = journey.active
    ? (currentStation?.title ?? "ایستگاه اکتشاف")
    : selectedLayer
      ? (getEarthLayer(selectedLayer)?.title ?? "اطلاعات لایه")
      : "مرکز کنترل ماموریت ";

  return (
    <>
      <main className="relative h-dvh w-full overflow-hidden bg-[#020817] text-white">
        <EarthScene
          selectedLayer={selectedLayer}
          exploded={exploded}
          onSelect={handleLayerSelect}
          journeyActive={journey.active}
          journeyStage={journey.stage}
          cameraLocked={journey.cameraLocked}
          resetToken={journey.resetToken}
          onResetComplete={journey.completeReset}
        />

        <BackgroundMusic />

        <Header journeyActive={journey.active} stage={journey.stage} />

        <LayerNavigation
          selectedLayer={selectedLayer}
          onSelect={handleLayerSelect}
          visible={!journey.active}
        />

        <section
          className={`
          fixed inset-x-3 bottom-24 z-30
          md:absolute md:inset-x-auto md:bottom-auto
          md:right-8 md:top-1/2 md:w-95
          md:-translate-y-1/2
        `}
        >
          <button
            type="button"
            onClick={() => setIsPanelOpen((value) => !value)}
            aria-expanded={isPanelOpen}
            aria-label={
              isPanelOpen ? "بستن پنل اطلاعات" : "باز کردن پنل اطلاعات"
            }
            className="
            mb-2 flex w-full items-center justify-between
            rounded-2xl border border-cyan-400/20
            bg-slate-950/95 px-4 py-3
            shadow-xl backdrop-blur-xl
            transition-colors hover:bg-slate-900
            md:hidden
          "
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="
              flex h-10 w-10 shrink-0 items-center justify-center
              rounded-xl border border-cyan-400/20
              bg-cyan-400/10 text-xl
            "
              >
                {journey.active ? "🌍" : selectedLayer ? "🔬" : "🚀"}
              </div>

              <div className="min-w-0 text-right">
                <h2 className="truncate text-sm font-bold text-white">
                  {panelTitle}
                </h2>

                <p className="mt-1 text-[10px] text-slate-400">
                  {isPanelOpen
                    ? "برای بستن پنل لمس کن"
                    : "برای مشاهده اطلاعات لمس کن"}
                </p>
              </div>
            </div>

            <div
              className={`
            flex h-9 w-9 shrink-0 items-center justify-center
            rounded-full bg-white/5 text-cyan-300
            transition-transform duration-300
            ${isPanelOpen ? "rotate-180" : "rotate-0"}
          `}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </div>
          </button>

          <div
            className={`
            overflow-hidden rounded-2xl
            transition-all duration-300 ease-in-out
            ${
              isPanelOpen
                ? "max-h-[calc(65dvh-60px)] opacity-100"
                : "max-h-0 opacity-0"
            }
            md:max-h-[80dvh]! md:opacity-100!
          `}
          >
            <div
              className="
            max-h-[calc(65dvh-60px)] overflow-y-auto
            overscroll-contain
            rounded-2xl
            md:max-h-[80dvh]
            scrollbar-thin
            [scrollbar-color:rgba(34,211,238,0.3)_transparent]
          "
            >
              {journey.active ? (
                currentStation && currentLayer ? (
                  <div
                    key={journey.stage}
                    className="
                    rounded-2xl border border-cyan-400/20
                    bg-slate-950/90 p-4
                    shadow-2xl shadow-cyan-950/20
                    backdrop-blur-xl
                    animate-in fade-in slide-in-from-bottom-3 duration-500
                    md:p-5
                  "
                  >
                    {/* Station Header */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-cyan-300">
                        ایستگاه {journey.stage + 1} از ۴
                      </span>

                      <span
                        className="rounded-full px-3 py-1 text-xs"
                        style={{
                          color: currentLayer.color,
                          backgroundColor: `${currentLayer.color}18`,
                        }}
                      >
                        {currentLayer.englishTitle}
                      </span>
                    </div>

                    <h2 className="mt-4 text-xl font-black text-white md:text-2xl">
                      {currentStation.title}
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-cyan-200">
                      {currentStation.subtitle}
                    </p>

                    <div className="my-4 h-px bg-white/10" />

                    <div>
                      <h3 className="text-sm font-bold text-amber-300">
                        ماموریت این ایستگاه
                      </h3>

                      <p className="mt-2 text-sm leading-8 text-slate-300">
                        {currentStation.mission}
                      </p>
                    </div>

                    <div className="mt-5">
                      <h3 className="text-sm font-bold text-white">
                        درباره این لایه
                      </h3>

                      <p className="mt-2 text-sm leading-8 text-slate-300">
                        {currentLayer.description}
                      </p>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-white/5 p-3">
                        <span className="text-xs text-slate-400">دما</span>

                        <p className="mt-2 text-sm font-bold text-orange-300">
                          {currentStation.temperature}
                        </p>
                      </div>

                      <div className="rounded-xl bg-white/5 p-3">
                        <span className="text-xs text-slate-400">ضخامت</span>

                        <p className="mt-2 text-sm font-bold text-white">
                          {currentLayer.thickness}
                        </p>
                      </div>
                    </div>

                    <div
                      className="
                    mt-5 rounded-xl border border-cyan-400/20
                    bg-cyan-400/5 p-4
                  "
                    >
                      <h3 className="text-sm font-bold text-cyan-300">
                        کشف علمی
                      </h3>

                      <p className="mt-2 text-sm leading-8 text-slate-300">
                        {currentStation.discovery}
                      </p>
                    </div>

                    <div className="mt-5">
                      <h3 className="mb-3 text-sm font-bold text-white">
                        دانستنی‌های جالب
                      </h3>

                      <ul className="space-y-2">
                        {currentLayer.facts.map((fact, index) => (
                          <li
                            key={index}
                            className="flex gap-2 text-sm leading-7 text-slate-300"
                          >
                            <span
                              style={{ color: currentLayer.color }}
                              className="shrink-0"
                            >
                              ✦
                            </span>

                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <div
                        className="
                      mb-2 flex justify-between
                      text-xs text-slate-400
                    "
                      >
                        <span>پیشرفت سفر</span>

                        <span>
                          {Math.round(((journey.stage + 1) / 4) * 100)}٪
                        </span>
                      </div>

                      <div
                        className="
                      h-2 overflow-hidden rounded-full bg-white/10
                    "
                      >
                        <div
                          className="
                          h-full rounded-full bg-cyan-400
                          transition-all duration-700
                        "
                          style={{
                            width: `${((journey.stage + 1) / 4) * 100}%`,
                          }}
                        />
                      </div>
                    </div>

                    <p
                      className="
                    mt-4 text-center text-xs
                    leading-6 text-slate-500
                  "
                    >
                      برای ادامه اکتشاف، از دکمه ایستگاه بعدی استفاده کن.
                    </p>
                  </div>
                ) : (
                  <div
                    className="
                  rounded-2xl bg-slate-950/90 p-5
                  text-sm text-slate-300 backdrop-blur-xl
                "
                  >
                    اطلاعات این ایستگاه در دسترس نیست.
                  </div>
                )
              ) : selectedLayer ? (
                <LayerInfo
                  layerId={selectedLayer}
                  onClose={() => setSelectedLayer(null)}
                />
              ) : (
                <MissionIntro
                  onStart={startJourney}
                  onSelectLayer={handleLayerSelect}
                />
              )}
            </div>
          </div>
        </section>

        <Footer
          journeyActive={journey.active}
          exploded={exploded}
          stage={journey.stage}
          onStart={startJourney}
          onNext={journey.next}
          onPrevious={journey.previous}
          onToggleExploded={() => setExploded((value) => !value)}
          onExit={exitJourney}
        />
      </main>

      <CopyrightFooter />
    </>
  );
}
