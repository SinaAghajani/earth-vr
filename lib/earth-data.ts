export type EarthLayerId =
    | "crust"
    | "mantle"
    | "outerCore"
    | "innerCore";

export type EarthLayer = {
    id: EarthLayerId;
    title: string;
    englishTitle: string;
    shortDescription: string;
    description: string;
    color: string;
    outerRadius: number;
    innerRadius: number;
    temperature: string;
    thickness: string;
    facts: string[];
};

export const EARTH_LAYERS: EarthLayer[] = [
    {
        id: "crust",
        title: "پوسته زمین",
        englishTitle: "CRUST",
        shortDescription: "بیرونی‌ترین لایه زمین",
        description:
            "پوسته، بیرونی‌ترین و نازک‌ترین لایه زمین است. قاره‌ها و کف اقیانوس‌ها روی این لایه قرار دارند.",
        color: "#75604d",
        outerRadius: 1,
        innerRadius: 0.94,
        temperature: "دمای سطح زمین متغیر است",
        thickness: "حدود ۵ تا ۷۰ کیلومتر",
        facts: [
            "از سنگ‌های جامد تشکیل شده است.",
            "به دو نوع قاره‌ای و اقیانوسی تقسیم می‌شود.",
            "محل زندگی انسان‌ها و بسیاری از موجودات است.",
        ],
    },
    {
        id: "mantle",
        title: "گوشته",
        englishTitle: "MANTLE",
        shortDescription: "ضخیم‌ترین بخش زمین",
        description:
            "گوشته زیر پوسته قرار دارد و بخش بزرگی از حجم زمین را تشکیل می‌دهد. مواد آن در مقیاس زمانی طولانی می‌توانند جریان پیدا کنند.",
        color: "#d85c22",
        outerRadius: 0.94,
        innerRadius: 0.52,
        temperature: "حدود ۵۰۰ تا ۴۰۰۰ درجه سانتی‌گراد",
        thickness: "حدود ۲۹۰۰ کیلومتر",
        facts: [
            "بزرگ‌ترین بخش حجمی زمین است.",
            "بیشتر مواد آن سنگ‌های داغ و جامد هستند.",
            "جریان مواد در آن با انتقال گرما ارتباط دارد.",
        ],
    },
    {
        id: "outerCore",
        title: "هسته خارجی",
        englishTitle: "OUTER CORE",
        shortDescription: "لایه فلزی مایع",
        description:
            "هسته خارجی عمدتاً از آهن و نیکل مایع تشکیل شده است. حرکت این مواد در ایجاد میدان مغناطیسی زمین نقش دارد.",
        color: "#ff9b27",
        outerRadius: 0.52,
        innerRadius: 0.27,
        temperature: "حدود ۴۰۰۰ تا ۵۵۰۰ درجه سانتی‌گراد",
        thickness: "حدود ۲۲۶۰ کیلومتر",
        facts: [
            "عمدتاً از آهن و نیکل تشکیل شده است.",
            "مواد آن در حالت مایع هستند.",
            "در ایجاد میدان مغناطیسی زمین نقش دارد.",
        ],
    },
    {
        id: "innerCore",
        title: "هسته داخلی",
        englishTitle: "INNER CORE",
        shortDescription: "مرکز جامد زمین",
        description:
            "هسته داخلی در مرکز زمین قرار دارد. با وجود دمای بسیار بالا، فشار عظیم باعث شده است مواد آن عمدتاً جامد باقی بمانند.",
        color: "#ffe28a",
        outerRadius: 0.27,
        innerRadius: 0,
        temperature: "حدود ۵۰۰۰ تا ۶۰۰۰ درجه سانتی‌گراد",
        thickness: "شعاع تقریبی ۱۲۲۰ کیلومتر",
        facts: [
            "عمدتاً از آهن و نیکل تشکیل شده است.",
            "در مرکز زمین قرار دارد.",
            "با وجود دمای بسیار بالا، عمدتاً جامد است.",
        ],
    },
];

export const getEarthLayer = (id: EarthLayerId) =>
    EARTH_LAYERS.find((layer) => layer.id === id);

export const getEarthLayerIndex = (id: EarthLayerId) =>
    EARTH_LAYERS.findIndex((layer) => layer.id === id);