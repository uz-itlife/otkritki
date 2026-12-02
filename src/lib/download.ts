import { jsPDF } from "jspdf";
import { SITE_URL } from "./site";

export type Format = "png" | "jpg" | "jfif" | "pdf";
export type PdfKind = "card" | "spread" | "notebook";

/** Characters Windows and Android refuse in file names. */
export const safeName = (name: string) => name.replace(/[/\\:*?"<>|]/g, "-").trim();

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = safeName(name);
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

const toBlob = (c: HTMLCanvasElement, type: string, q?: number) =>
  new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("Не удалось собрать картинку."))), type, q));

/** Page size in millimetres; a postcard is A6 landscape (148 × 105). */
function pageSize(kind: PdfKind, c: HTMLCanvasElement): [number, number] {
  if (kind === "notebook") return Math.abs(c.height / c.width - 297 / 210) < 0.01 ? [210, 297] : [148, (148 * c.height) / c.width];
  if (kind === "spread") { const w = c.width > c.height ? 297 : 210; return [w, (w * c.height) / c.width]; }
  return c.width >= c.height ? [148, 105] : [105, 148];
}

/** A printed site address on a page: where to put a clickable link over it, in canvas pixels. */
export type LinkSpot = { page: number; x: number; y: number; w: number; h: number };

/** Builds the files without saving them: `items` are [file name without extension, canvas]. */
export async function buildFiles(items: [string, HTMLCanvasElement][], fmt: Format, kind: PdfKind, pdfName: string, link?: LinkSpot): Promise<File[]> {
  if (fmt === "pdf") {
    let doc: jsPDF | null = null;
    items.forEach(([, c], i) => {
      const [w, h] = pageSize(kind, c);
      const o = w > h ? "landscape" : "portrait";
      if (!doc) doc = new jsPDF({ orientation: o, unit: "mm", format: [w, h] });
      else doc.addPage([w, h], o);
      doc.addImage(c.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, w, h);
      if (link && link.page === i) {
        const k = w / c.width;
        doc.link(link.x * k, link.y * k, link.w * k, link.h * k, { url: `https://${SITE_URL}` });
      }
    });
    if (!doc) return [];
    const d = doc as jsPDF;
    d.setProperties({ title: "Новогодняя открытка", creator: SITE_URL });
    return [new File([d.output("blob")], safeName(`${pdfName}.pdf`), { type: "application/pdf" })];
  }
  const type = fmt === "png" ? "image/png" : "image/jpeg";
  const out: File[] = [];
  for (const [name, c] of items) out.push(new File([await toBlob(c, type, 0.95)], safeName(`${name}.${fmt}`), { type }));
  return out;
}

export async function saveFiles(files: File[]) {
  for (const [i, f] of files.entries()) {
    if (i) await new Promise((r) => setTimeout(r, 350));
    saveBlob(f, f.name);
  }
}

/** True when the system share sheet can take image files (phones, some desktop browsers). */
export function canShareFiles(): boolean {
  try {
    return typeof navigator !== "undefined" && !!navigator.canShare
      && navigator.canShare({ files: [new File([new Uint8Array(1)], "x.jpg", { type: "image/jpeg" })] });
  } catch {
    return false;
  }
}

/** Opens the share sheet. Resolves false when the person closed it. */
export async function shareFiles(files: File[], text: string): Promise<boolean> {
  try {
    await navigator.share({ files, text });
    return true;
  } catch (e) {
    if (e instanceof DOMException && e.name === "AbortError") return false;
    throw e;
  }
}
