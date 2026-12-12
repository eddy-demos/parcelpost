export type Zone = "domestic" | "regional" | "international";

const REGIONAL = new Set(["CA", "MX"]);

export function zoneFor(origin: string, destination: string): Zone {
  const from = origin.toUpperCase();
  const to = destination.toUpperCase();
  if (from === to) return "domestic";
  if (from === "US" && REGIONAL.has(to)) return "regional";
  return "international";
}
