type Props = {
  message?: string;
};

export default function LoadingScreen({
  message = "در حال آماده‌سازی ماموریت زمین...",
}: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-100 flex items-center justify-center bg-[#020817] text-white"
    >
      <div className="flex flex-col items-center gap-5 px-5 text-center">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-cyan-400/20 border-t-cyan-400" />

          <span className="text-3xl">🌍</span>
        </div>

        <div>
          <h2 className="text-xl font-bold">ماموریت زمین</h2>

          <p className="mt-2 text-sm text-slate-400">{message}</p>
        </div>

        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-cyan-400" />
        </div>
      </div>
    </div>
  );
}
