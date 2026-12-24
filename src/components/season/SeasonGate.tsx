"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { isSeason } from "@/lib/season";

const subscribe = () => () => {};

/** Oculta lo navideño en el navegador si la página guardada en caché ya venció. */
export function SeasonGate({ children }: { children: ReactNode }) {
  const active = useSyncExternalStore(subscribe, isSeason, () => true);
  return active ? children : null;
}
