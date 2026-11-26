export default function CopyrightFooter() {
  return (
    <footer className="relative z-20 w-full border-t border-cyan-400/15 bg-slate-950 px-4 py-5 text-center">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2">
        <p className="text-sm font-bold text-cyan-300">🌍 ماموریت زمین</p>

        <p className="text-xs leading-7 text-slate-400">
          طراحی و توسعه توسط
          <span className="mx-1 font-bold text-white">سینا آقاجانی</span>
        </p>

        <p className="text-xs text-slate-400">
          ایده‌گرفته از آموزگار پایه ششم، خانم آذرجو
        </p>

        <div className="my-1 h-px w-20 bg-cyan-400/30" />

        <p className="text-[11px] text-slate-500" dir="ltr">
          © 2026 Sina Aghajani. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
