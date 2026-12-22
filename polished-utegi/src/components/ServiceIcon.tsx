import React from "react";
import {
  Ship,
  Truck,
  FileCheck,
  Warehouse,
  Wrench,
  Briefcase,
  Scale,
  HeartPulse,
  Package,
  Plane,
  Landmark,
  Layers,
} from "lucide-react";

const ICON_MAP = {
  Ship,
  Truck,
  FileCheck,
  Warehouse,
  Wrench,
  Briefcase,
  Scale,
  HeartPulse,
  Package,
  Plane,
  Landmark,
  Layers,
} as const;

export type IconKey = keyof typeof ICON_MAP;

export function isIconKey(value: string): value is IconKey {
  return Object.prototype.hasOwnProperty.call(ICON_MAP, value);
}

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: IconKey;
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} />;
}
