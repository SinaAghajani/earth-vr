"use client";

import type { JourneyStage } from "@/lib/journey-data";

const stations = [
  {
    title: "پوسته زمین",
    subtitle: "ایستگاه اول | CRUST",
    temperature: "دمای سطح زمین متغیر است",
    description:
      "پوسته زمین بیرونی‌ترین و نازک‌ترین لایه سیاره ماست. قاره‌ها و کف اقیانوس‌ها روی این لایه قرار دارند. پوسته از سنگ‌های جامد تشکیل شده است.",
    facts: [
      "ضخامت تقریبی: ۵ تا ۷۰ کیلومتر",
      "شامل پوسته قاره‌ای و اقیانوسی",
      "محل زندگی انسان‌ها و بسیاری از موجودات",
    ],
    color: "#b58b68",
  },
  {
    title: "گوشته",
    subtitle: "ایستگاه دوم | MANTLE",
    temperature: "حدود ۵۰۰ تا ۴۰۰۰ درجه سانتی‌گراد",
    description:
      "گوشته ضخیم‌ترین بخش زمین است. سنگ‌های این لایه در شرایط دمایی و فشار بسیار زیاد، در مقیاس زمانی طولانی رفتار خمیری و جریان‌مانند دارند.",
    facts: [
      "ضخامت تقریبی: ۲۹۰۰ کیلومتر",
      "بزرگ‌ترین بخش حجمی زمین",
      "حرکت مواد گوشته با جابه‌جایی گرما مرتبط است",
    ],
    color: "#e56b32",
  },
  {
    title: "هسته خارجی",
    subtitle: "ایستگاه سوم | OUTER CORE",
    temperature: "حدود ۴۰۰۰ تا ۵۵۰۰ درجه سانتی‌گراد",
    description:
      "هسته خارجی عمدتاً از آهن و نیکل مایع تشکیل شده است. حرکت این مواد فلزی به ایجاد میدان مغناطیسی زمین کمک می‌کند.",
    facts: [
      "ضخامت تقریبی: ۲۲۶۰ کیلومتر",
      "مواد آن در حالت مایع هستند",
      "در شکل‌گیری میدان مغناطیسی زمین نقش دارد",
    ],
    color: "#ff9b27",
  },
  {
    title: "هسته داخلی",
    subtitle: "ایستگاه چهارم | INNER CORE",
    temperature: "حدود ۵۰۰۰ تا ۶۰۰۰ درجه سانتی‌گراد",
    description:
      "هسته داخلی با وجود دمای بسیار بالا، به دلیل فشار عظیم در مرکز زمین عمدتاً در حالت جامد است و بخش مرکزی سیاره ما را تشکیل می‌دهد.",
    facts: [
      "شعاع تقریبی: ۱۲۲۰ کیلومتر",
      "بخش مرکزی زمین",
      "عمدتاً از آهن و نیکل تشکیل شده است",
    ],
    color: "#ffe28a",
  },
];

type Props = {
  stage: JourneyStage;
  onNext: () => void;
  onPrevious: () => void;
  onExit: () => void;
};

export default function JourneyPanel({
  stage,
  onNext,
  onPrevious,
  onExit,
}: Props) {
  const station = stations[stage];

  return (
    <div className="w-full max-w-95 rounded-2xl border border-white/10 bg-slate-950/85 p-5 text-white shadow-2xl backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-slate-400">
            سفر اکتشافی | ایستگاه {stage + 1} از ۴
          </div>

          <h2 className="mt-2 text-xl font-bold">{station.title}</h2>

          <div className="mt-1 text-xs tracking-wider text-slate-400">
            {station.subtitle}
          </div>
        </div>

        <div
          className="h-12 w-12 rounded-full shadow-lg"
          style={{
            background: `radial-gradient(circle, ${station.color}, transparent)`,
          }}
        />
      </div>

      <div className="mb-4 flex gap-2">
        {stations.map((item, index) => (
          <div
            key={index}
            className="h-1.5 flex-1 rounded-full transition-all"
            style={{
              backgroundColor:
                index <= stage ? item.color : "rgba(255,255,255,0.12)",
            }}
          />
        ))}
      </div>

      <div
        className="mb-4 rounded-xl border border-white/10 p-3"
        style={{ backgroundColor: `${station.color}15` }}
      >
        <div className="text-xs text-slate-400">دمای تقریبی</div>
        <div className="mt-1 font-semibold">{station.temperature}</div>
      </div>

      <p className="text-sm leading-7 text-slate-300">{station.description}</p>

      <ul className="mt-4 space-y-2">
        {station.facts.map((fact, index) => (
          <li key={index} className="flex gap-2 text-sm text-slate-300">
            <span style={{ color: station.color }}>✦</span>
            <span>{fact}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 text-xs leading-6 text-slate-500">
        <text>
          مقادیر دما و ضخامت تقریبی هستند و با توجه به عمق و مدل علمی مورد
          استفاده متفاوت‌اند.
        </text>
      </div>

      <div className="mt-5 flex gap-2">
        <button
          onClick={onPrevious}
          disabled={stage === 0}
          className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
        >
          ایستگاه قبلی
        </button>

        {stage < 3 ? (
          <button
            onClick={onNext}
            className="flex-1 rounded-xl px-3 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
            style={{ backgroundColor: station.color }}
          >
            ایستگاه بعدی ←
          </button>
        ) : (
          <button
            onClick={onExit}
            className="flex-1 rounded-xl bg-emerald-600 px-3 py-3 text-sm font-bold transition hover:bg-emerald-500"
          >
            پایان سفر
          </button>
        )}
      </div>

      <button
        onClick={onExit}
        className="mt-3 w-full rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white"
      >
        خروج از ماموریت
      </button>
    </div>
  );
}
