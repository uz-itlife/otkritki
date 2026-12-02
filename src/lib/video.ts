import { render, mk, drawFlip, thetaAt, VIDEO_LEN, VIDEO_OUTRO, type CardState } from "@/engine/postcard";
import { SITE_URL } from "./site";

export interface VideoResult { blob: Blob; ext: "mp4" | "webm" }

/** Records an ~8 s clip: the card shows its front, flips to the back, returns, then shrinks under the site address. */
export function canRecord(): boolean {
  return typeof window !== "undefined" && "MediaRecorder" in window && "captureStream" in HTMLCanvasElement.prototype;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function recordFlip(state: CardState, image: HTMLImageElement | null, outro: string, mark?: (c: HTMLCanvasElement) => void): Promise<VideoResult> {
  const types = ["video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
  const mime = types.find((t) => MediaRecorder.isTypeSupported(t)) ?? "";
  const ext = mime.includes("mp4") ? "mp4" : "webm";
  const front = render.front(state, image);
  const back = render.back(state, image);
  if (mark) { mark(front); mark(back); }
  const W = 1280, H = 720;
  const c = mk(W, H);
  const x = c.getContext("2d")!;
  const bg = render.desk(state, W, H);
  const snow = Array.from({ length: 120 }, (_, i) => {
    const r = Math.sin(i * 12.9898) * 43758.5453;
    const f = (k: number) => Math.abs((r * k) % 1);
    return { x: f(1) * W, y: f(3) * H, r: 1 + f(5) * 3, v: 20 + f(7) * 50, d: f(11) * 6 };
  });
  const stream = c.captureStream(30);
  const rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 6e6 } : {});
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  return new Promise((resolve, reject) => {
    rec.onstop = () => resolve({ blob: new Blob(chunks, { type: mime || "video/webm" }), ext });
    rec.onerror = () => reject(new Error("Запись видео прервалась."));
    rec.start();
    const t0 = performance.now();
    const frame = () => {
      const t = (performance.now() - t0) / 1000;
      x.drawImage(bg, 0, 0);
      const th = thetaAt(t);
      const lift = Math.abs(Math.sin(th)) * 14;
      const e = state.siteMark ? ease(Math.min(1, Math.max(0, (t - (VIDEO_LEN - VIDEO_OUTRO)) / VIDEO_OUTRO))) : 0;
      const k = 1 - 0.4 * e;
      drawFlip(x, front, back, W / 2, H / 2 - lift + Math.sin(t * 1.6) * 3 - 70 * e, 820 * k, ((820 * 918) / 1280) * k, th);
      if (e > 0) {
        x.save();
        x.globalAlpha = e;
        x.textAlign = "center";
        x.fillStyle = "#fff";
        x.shadowColor = "rgba(0,0,0,.6)";
        x.shadowBlur = 8;
        x.font = '64px "Marck Script", cursive';
        x.fillText(outro, W / 2, H - 120);
        x.font = '30px "PT Sans", sans-serif';
        x.fillText(SITE_URL, W / 2, H - 70);
        x.restore();
      }
      x.fillStyle = "rgba(255,255,255,.85)";
      for (const p of snow) {
        x.beginPath();
        x.arc(p.x + Math.sin(t + p.d) * 12, (p.y + p.v * t) % H, p.r, 0, 7);
        x.fill();
      }
      if (t < VIDEO_LEN) requestAnimationFrame(frame);
      else rec.stop();
    };
    requestAnimationFrame(frame);
  });
}
