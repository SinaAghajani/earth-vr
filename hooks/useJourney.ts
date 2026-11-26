"use client";

import { useCallback, useState } from "react";

import {
    getNextStage,
    getPreviousStage,
    type JourneyStage,
} from "@/lib/journey-data";

export function useJourney() {
    const [active, setActive] = useState(false);
    const [stage, setStage] = useState<JourneyStage>(0);

    const [isResetting, setIsResetting] = useState(false);
    const [resetToken, setResetToken] = useState(0);

    const start = useCallback(() => {
        setStage(0);
        setActive(true);
        setIsResetting(false);
    }, []);

    const next = useCallback(() => {
        setStage((current) => getNextStage(current));
    }, []);

    const previous = useCallback(() => {
        setStage((current) => getPreviousStage(current));
    }, []);

    const goTo = useCallback((nextStage: JourneyStage) => {
        setStage(nextStage);
    }, []);

    const exit = useCallback(() => {
        setActive(false);
        setStage(0);
        setIsResetting(true);
        setResetToken((current) => current + 1);
    }, []);

    const completeReset = useCallback(() => {
        setIsResetting(false);
    }, []);

    return {
        active,
        stage,
        isResetting,
        resetToken,

        start,
        next,
        previous,
        goTo,
        exit,
        completeReset,

        cameraLocked: active || isResetting,
        isFirstStage: stage === 0,
        isLastStage: stage === 3,
    };
}