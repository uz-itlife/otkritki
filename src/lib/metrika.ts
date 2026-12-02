/* Yandex Metrika goals. Never pass the greeting, signature, names, address or postcode here. */

type Ym = (id: number, method: string, ...args: unknown[]) => void;
declare global { interface Window { ym?: Ym } }

export const YM_ID = Number(process.env.NEXT_PUBLIC_YM_ID) || 0;

export type GoalParams = Record<string, string | number>;

/* Same queue stub as the Metrika tag: calls made before tag.js loads wait in ym.a. */
function ym(): Ym | undefined {
  if (!YM_ID || typeof window === "undefined") return undefined;
  if (!window.ym) {
    const stub = ((...args: unknown[]) => { (stub.a ||= []).push(args); }) as Ym & { a?: unknown[][]; l?: number };
    stub.l = Date.now();
    window.ym = stub;
  }
  return window.ym;
}

/** Sends a goal; does nothing without the counter id. Never throws. */
export function goal(name: string, params?: GoalParams) {
  try { ym()?.(YM_ID, "reachGoal", name, params); } catch { /* the counter must never break the page */ }
}

export function hit(url: string) {
  try { ym()?.(YM_ID, "hit", url); } catch { /* same */ }
}
