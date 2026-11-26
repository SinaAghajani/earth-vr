import type { EarthLayerId } from "./earth";

export type JourneyStage = 0 | 1 | 2 | 3;

export interface JourneyStation {
    stage: JourneyStage;
    layerId: EarthLayerId;
    title: string;
    subtitle: string;
    mission: string;
    discovery: string;
    color: string;
    temperature: string;
}