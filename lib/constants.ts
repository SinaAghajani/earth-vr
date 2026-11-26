export const APP_CONFIG = {
    title: "ماموریت زمین",
    subtitle: "سفری به اعماق سیاره ما",
    description: "آزمایشگاه مجازی علوم ششم ابتدایی",
    version: "1.0.0",
};

export const EARTH_COLORS = {
    crust: "#75604d",
    mantle: "#d85c22",
    outerCore: "#ff9b27",
    innerCore: "#ffe28a",
    atmosphere: "#65baff",
    space: "#020817",
};

export const JOURNEY_CONFIG = {
    totalStages: 4,
    animationDuration: 2.6,
    cameraFov: 40,
    initialCameraPosition: [3.5, 1.8, 4.8] as [number, number, number],
    cameraPositions: [
        [0, 0.12, 1.48],
        [0, 0, 0.72],
        [0, 0, 0.4],
        [0, 0, 0.305],
    ] as [number, number, number][],
};

export const BREAKPOINTS = {
    mobile: 640,
    tablet: 768,
    desktop: 1024,
};

export const LAYER_ORDER = [
    "crust",
    "mantle",
    "outerCore",
    "innerCore",
] as const;