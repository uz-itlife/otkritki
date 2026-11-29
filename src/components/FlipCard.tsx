"use client";

import { useState } from "react";
import { useT } from "@/i18n";

/** A postcard that turns over in 3D on click or tap. Images are data URLs or plain URLs. */
export function FlipCard({ front, back, portrait }: { front: string; back: string; portrait: boolean }) {
  const V = useT().editor.view;
  const [on, setOn] = useState(false);
  return (
    <button type="button" className={"flip" + (portrait ? " port" : "") + (on ? " on" : "")}
      aria-label={V.flipAria} aria-pressed={on} onClick={() => setOn(!on)}>
      <div className="flip-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="face front" src={front} alt={V.faceFront} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="face back" src={back} alt={V.faceBack} />
      </div>
    </button>
  );
}
