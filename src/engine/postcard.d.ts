export type Tab = "front" | "back" | "full" | "nb";

export interface CardState {
  tab: Tab;
  preset: string;
  text: string;
  signPrefix: string;
  sign: string;
  heart: boolean;
  signAlign: "left" | "right";
  to: string;
  addr: string;
  zip: string;
  stamp: number;
  stampLabel: string;
  postmark: boolean;
  pmDate: string;
  scene: string;
  /** "scene" (drawn), "card:<set>/<name>" (picture from cards/) or "own" (uploaded). */
  src: string;
  picCat: "drawn" | "soviet" | "modern" | "y2027" | "own";
  orient: "auto" | "land" | "port";
  title: string;
  titleFont: string;
  titlePos: string;
  titleArc: "line" | "arc";
  titleSize: number;
  titleColor: string;
  outline: string;
  /** none, white, gold, flakes, garland, ramhorn, stitch, geo. */
  frame: string;
  layout: "row" | "col";
  deskBg: string;
  nbTitle: string;
  nbDate: string;
  nbRule: "grid" | "lines";
  tone: string;
  grain: number;
  aging: number;
  worn: boolean;
  font: string;
  hand: number;
  ink: string;
  seed: number;
  dlWhat: string;
  /** Print the site address on the back, the sheet, the spread and the video. */
  siteMark: boolean;
  /** Back template id from BACKS; unknown values render "classic". */
  back: string;
}

export interface Lang { id: string; label: string; items: string[] }
export interface Hand { f: string; n: string; s: number; w: number }
/** Back template: id, Russian name, ink applied when it is picked. */
export interface Back { id: string; n: string; ink?: string }
export interface Stamp { n: string; bg: string; m: string; v: string }

export const LANGS: Lang[];
export const HANDS: Hand[];
export const INKS: [string, string][];
export const NIGHT_INKS: [string, string][];
export const BACKS: Back[];
export const TCOLORS: [string, string][];
export const TONES: Record<string, string>;
export const STAMPS: Stamp[];
export const DEFAULTS: CardState;
export const VIDEO_LEN: number;
export const VIDEO_OUTRO: number;

export function sanitize(state: unknown): CardState;
export function watermark(c: HTMLCanvasElement): HTMLCanvasElement;
export function mk(w: number, h: number): HTMLCanvasElement;
export function rngFrom(seed: number): () => number;
export function thetaAt(t: number): number;
export function drawFlip(
  x: CanvasRenderingContext2D, front: HTMLCanvasElement, back: HTMLCanvasElement,
  cx: number, cy: number, w: number, h: number, theta: number
): void;

type Img = HTMLImageElement | null | undefined;
export const render: {
  /** True when the front comes out vertical (orient, or a tall picture on "auto"). */
  portrait(st: Partial<CardState>, img?: Img): boolean;
  front(st: Partial<CardState>, img?: Img): HTMLCanvasElement;
  back(st: Partial<CardState>, img?: Img): HTMLCanvasElement;
  /** Rectangle of the printed site address on the back, in canvas px; null when it is switched off. */
  backLink(st: Partial<CardState>): { x: number; y: number; w: number; h: number } | null;
  notebook(st: Partial<CardState>, img?: Img): HTMLCanvasElement[];
  spread(st: Partial<CardState>, img?: Img): HTMLCanvasElement;
  desk(st: Partial<CardState>, W: number, H: number): HTMLCanvasElement;
  /** Draw a back template, scaled down, into the canvas. */
  backThumb(st: Partial<CardState>, canvas: HTMLCanvasElement, id: string): void;
  stampThumb(st: Partial<CardState>, canvas: HTMLCanvasElement, idx: number): void;
};
