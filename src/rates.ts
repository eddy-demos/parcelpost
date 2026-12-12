import { zoneFor, type Zone } from "./zones.ts";

export interface Parcel {
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
}

export type Service = "ground" | "express";

const BASE_CENTS: Record<Zone, number> = {
  domestic: 599,
  regional: 1499,
  international: 2999,
};

const PER_KG_CENTS: Record<Zone, number> = {
  domestic: 120,
  regional: 310,
  international: 650,
};

/** Volumetric weight: L x W x H / 5000, the common carrier divisor. */
export function billableWeightKg(p: Parcel): number {
  if (p.weightKg <= 0) throw new RangeError("weight must be positive");
  const volumetric = (p.lengthCm * p.widthCm * p.heightCm) / 5000;
  return Math.ceil(Math.max(p.weightKg, volumetric) * 2) / 2; // round up to 0.5 kg
}

export function quoteCents(
  parcel: Parcel,
  origin: string,
  destination: string,
  service: Service = "ground",
): number {
  const zone = zoneFor(origin, destination);
  const weight = billableWeightKg(parcel);
  const ground = BASE_CENTS[zone] + Math.round(weight * PER_KG_CENTS[zone]);
  return service === "express" ? Math.round(ground * 1.75) : ground;
}

export function formatUsd(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}
