export type EarthLayerId =
    | "crust"
    | "mantle"
    | "outerCore"
    | "innerCore";

export interface EarthLayer {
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
}