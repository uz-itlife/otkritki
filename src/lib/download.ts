import { jsPDF } from "jspdf";

export type Format = "png" | "jpg" | "jfif" | "pdf";
export type PdfKind = "card" | "spread" | "notebook";

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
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

export async function exportFiles(items: [string, HTMLCanvasElement][], fmt: Format, kind: PdfKind, base: string) {
  if (fmt === "pdf") {
    let doc: jsPDF | null = null;
    for (const [, c] of items) {
      const [w, h] = pageSize(kind, c);
      const o = w > h ? "landscape" : "portrait";
      if (!doc) doc = new jsPDF({ orientation: o, unit: "mm", format: [w, h] });
      else doc.addPage([w, h], o);
      doc.addImage(c.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, w, h);
    }
    if (doc) saveBlob(doc.output("blob"), `${base}.pdf`);
    return;
  }
  const type = fmt === "png" ? "image/png" : "image/jpeg";
  for (const [name, c] of items) {
    saveBlob(await toBlob(c, type, 0.95), `${name}.${fmt}`);
    await new Promise((r) => setTimeout(r, 350));
  }
}
