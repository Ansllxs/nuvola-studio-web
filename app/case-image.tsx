"use client";

import { useRef, type ReactNode } from "react";

type Props = { label: string; en: boolean; children: ReactNode };

export default function CaseImage({ label, en, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" className="case-preview" aria-haspopup="dialog"
      aria-label={(en ? "Enlarge image, " : "Ampliar imagen, ") + label}
      onClick={() => dialog.current?.showModal()}>
      {children}
    </button>
    <dialog ref={dialog} className="case-zoom" aria-label={label}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className="case-zoom-bar">
        <span>{label}</span>
        <button type="button" className="button small dark" onClick={() => dialog.current?.close()}>
          {en ? "Close" : "Cerrar"} <span aria-hidden="true">×</span>
        </button>
      </div>
      {children}
    </dialog>
  </>;
}
