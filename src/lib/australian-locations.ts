export type AustralianStateCode = "NSW" | "VIC" | "QLD" | "WA" | "SA" | "TAS" | "NT" | "ACT";

export type LocationOption = {
  value: string;
  label: string;
};

export const ALL_LOCATIONS_VALUE = "all";

export const australianStates: { code: AustralianStateCode; name: string }[] = [
  { code: "NSW", name: "New South Wales" },
  { code: "VIC", name: "Victoria" },
  { code: "QLD", name: "Queensland" },
  { code: "WA", name: "Western Australia" },
  { code: "SA", name: "South Australia" },
  { code: "TAS", name: "Tasmania" },
  { code: "NT", name: "Northern Territory" },
  { code: "ACT", name: "Australian Capital Territory" },
];

/** Major cities and suburbs grouped by state for listing filters */
export const citiesByState: Record<AustralianStateCode, LocationOption[]> = {
  NSW: [
    { value: "sydney", label: "Sydney" },
    { value: "mosman", label: "Mosman" },
    { value: "byron-bay", label: "Byron Bay" },
    { value: "newcastle", label: "Newcastle" },
    { value: "parramatta", label: "Parramatta" },
    { value: "bondi", label: "Bondi" },
  ],
  VIC: [
    { value: "melbourne", label: "Melbourne" },
    { value: "southbank", label: "Southbank" },
    { value: "st-kilda", label: "St Kilda" },
    { value: "richmond", label: "Richmond" },
    { value: "dandenong-south", label: "Dandenong South" },
    { value: "port-melbourne", label: "Port Melbourne" },
    { value: "geelong", label: "Geelong" },
  ],
  QLD: [
    { value: "brisbane", label: "Brisbane" },
    { value: "gold-coast", label: "Gold Coast" },
    { value: "mermaid-beach", label: "Mermaid Beach" },
    { value: "sunshine-coast", label: "Sunshine Coast" },
    { value: "cairns", label: "Cairns" },
  ],
  WA: [
    { value: "perth", label: "Perth" },
    { value: "cottesloe", label: "Cottesloe" },
    { value: "fremantle", label: "Fremantle" },
  ],
  SA: [
    { value: "adelaide", label: "Adelaide" },
    { value: "glenelg", label: "Glenelg" },
  ],
  TAS: [
    { value: "hobart", label: "Hobart" },
    { value: "launceston", label: "Launceston" },
  ],
  NT: [
    { value: "darwin", label: "Darwin" },
    { value: "alice-springs", label: "Alice Springs" },
  ],
  ACT: [{ value: "canberra", label: "Canberra" }],
};

export function getCitiesForState(state: string | null): LocationOption[] {
  if (!state || state === ALL_LOCATIONS_VALUE) return [];
  return citiesByState[state as AustralianStateCode] ?? [];
}

export function getStateLabel(code: string): string {
  return australianStates.find((s) => s.code === code)?.name ?? code;
}

export function getCityLabel(state: string, city: string): string {
  return getCitiesForState(state).find((c) => c.value === city)?.label ?? city;
}
