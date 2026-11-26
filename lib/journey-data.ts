import type { EarthLayerId } from "./earth-data";

export type JourneyStage = 0 | 1 | 2 | 3;

export type JourneyStation = {
    stage: JourneyStage;
    layerId: EarthLayerId;
    title: string;
    subtitle: string;
    mission: string;
    discovery: string;
    color: string;
    temperature: string;
};

export const JOURNEY_STATIONS: JourneyStation[] = [
    {
        stage: 0,
        layerId: "crust",
        title: "ایستگاه پوسته",
        subtitle: "آغاز سفر به اعماق زمین",
        mission: "با بیرونی‌ترین لایه سیاره خود آشنا شو.",
        discovery:
            "پوسته زمین بسیار نازک‌تر از لایه‌های زیرین است و قاره‌ها و اقیانوس‌ها روی آن قرار دارند.",
        color: "#b58b68",
        temperature: "دمای سطح متغیر است",
    },
    {
        stage: 1,
        layerId: "mantle",
        title: "ایستگاه گوشته",
        subtitle: "سفر به لایه ضخیم زمین",
        mission: "ساختار گوشته و حرکت مواد داغ را کشف کن.",
        discovery:
            "مواد گوشته در زمان‌های بسیار طولانی حرکت می‌کنند و این حرکت با جابه‌جایی گرما درون زمین مرتبط است.",
        color: "#e56b32",
        temperature: "حدود ۵۰۰ تا ۴۰۰۰ درجه",
    },
    {
        stage: 2,
        layerId: "outerCore",
        title: "ایستگاه هسته خارجی",
        subtitle: "ورود به دنیای فلزات مذاب",
        mission: "با آهن و نیکل مایع آشنا شو.",
        discovery:
            "حرکت فلزات مایع در هسته خارجی در شکل‌گیری میدان مغناطیسی زمین نقش مهمی دارد.",
        color: "#ff9b27",
        temperature: "حدود ۴۰۰۰ تا ۵۵۰۰ درجه",
    },
    {
        stage: 3,
        layerId: "innerCore",
        title: "ایستگاه هسته داخلی",
        subtitle: "رسیدن به مرکز زمین",
        mission: "راز جامد بودن مرکز زمین را کشف کن.",
        discovery:
            "هسته داخلی با وجود دمای بسیار بالا، به دلیل فشار فوق‌العاده زیاد عمدتاً جامد است.",
        color: "#ffe28a",
        temperature: "حدود ۵۰۰۰ تا ۶۰۰۰ درجه",
    },
];

export const getJourneyStation = (stage: JourneyStage) =>
    JOURNEY_STATIONS[stage];

export const getNextStage = (stage: JourneyStage): JourneyStage =>
    Math.min(3, stage + 1) as JourneyStage;

export const getPreviousStage = (stage: JourneyStage): JourneyStage =>
    Math.max(0, stage - 1) as JourneyStage;