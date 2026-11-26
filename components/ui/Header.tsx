import { APP_CONFIG } from "@/lib/constants";
import GlassPanel from "@/components/shared/GlassPanel";

type Props = {
  journeyActive?: boolean;
  stage?: number;
};

export default function Header({ journeyActive = false, stage = 0 }: Props) {
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-4 py-4 md:px-8">
      <div>
        <h1 className="text-lg font-black tracking-tight text-white md:text-2xl">
          {APP_CONFIG.title}
        </h1>

        <p className="mt-1 text-xs text-slate-400 md:text-sm">
          {APP_CONFIG.subtitle}
        </p>
      </div>

      <GlassPanel padding="sm" className="hidden sm:block">
        <div className="flex items-center gap-2 text-xs text-cyan-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

          {journeyActive
            ? `در حال سفر | ایستگاه ${stage + 1} از ۴`
            : APP_CONFIG.description}
        </div>
      </GlassPanel>
    </header>
  );
}
