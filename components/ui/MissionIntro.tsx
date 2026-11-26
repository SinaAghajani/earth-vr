import GlassPanel from "@/components/shared/GlassPanel";
import IconButton from "@/components/shared/IconButton";
import { EARTH_LAYERS } from "@/lib/earth-data";

type Props = {
  onStart: () => void;
  onSelectLayer: (id: (typeof EARTH_LAYERS)[number]["id"]) => void;
};

export default function MissionIntro({ onStart, onSelectLayer }: Props) {
  return (
    <GlassPanel className="w-full max-w-95">
      <div className="text-xs font-semibold text-cyan-300">
        ماموریت اکتشافی شماره ۰۰۱
      </div>

      <h2 className="mt-3 text-xl font-black leading-9">
        آماده سفر به مرکز زمین هستی؟
      </h2>

      <p className="mt-3 text-sm leading-7 text-slate-300">
        در این ماموریت از پوسته زمین عبور می‌کنیم، وارد گوشته می‌شویم و با هسته
        خارجی و داخلی سیاره آشنا خواهیم شد.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2">
        {EARTH_LAYERS.map((layer, index) => (
          <button
            key={layer.id}
            onClick={() => onSelectLayer(layer.id)}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-right text-sm transition hover:bg-white/10"
          >
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: layer.color }}
            />

            <span>{layer.title}</span>
            <span className="mr-auto text-xs text-slate-500">{index + 1}</span>
          </button>
        ))}
      </div>

      <div className="mt-5">
        <IconButton
          icon="🚀"
          label="شروع ماموریت "
          variant="primary"
          onClick={onStart}
          className="w-full"
        />
      </div>

      <p className="mt-3 text-center text-xs text-slate-500">
        مناسب برای دانش‌آموزان پایه ششم ابتدایی
      </p>
    </GlassPanel>
  );
}
