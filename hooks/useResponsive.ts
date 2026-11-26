"use client";

import { useEffect, useState } from "react";

import { BREAKPOINTS } from "@/lib/constants";

type DeviceType = "mobile" | "tablet" | "desktop";

function getDeviceType(width: number): DeviceType {
    if (width < BREAKPOINTS.mobile) return "mobile";
    if (width < BREAKPOINTS.desktop) return "tablet";
    return "desktop";
}

export function useResponsive() {
    const [width, setWidth] = useState<number | null>(null);

    useEffect(() => {
        const updateWidth = () => {
            setWidth(window.innerWidth);
        };

        updateWidth();

        window.addEventListener("resize", updateWidth);

        return () => {
            window.removeEventListener("resize", updateWidth);
        };
    }, []);

    const device = width === null ? "desktop" : getDeviceType(width);

    return {
        width,
        device,
        isMobile: device === "mobile",
        isTablet: device === "tablet",
        isDesktop: device === "desktop",
        isReady: width !== null,
    };
}