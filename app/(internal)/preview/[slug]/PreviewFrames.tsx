"use client";

import { useEffect, useRef, useState } from "react";

type Frame = { label: string; width: number; height: number };
type Logged = { at: number; type: string; path: string };

/**
 * The template in three iframes, each with a log of the messages it posts to its parent
 * (template-ready, template-navigate), the same ones the main site's viewer receives.
 * "Send viewer-hello" checks that a late-listening viewer still gets template-ready.
 */
export function PreviewFrames({ src, name, frames, scale }: { src: string; name: string; frames: Frame[]; scale: number }) {
  const refs = useRef<Array<HTMLIFrameElement | null>>([]);
  const start = useRef(0);
  const [logs, setLogs] = useState<Logged[][]>(() => frames.map(() => []));

  useEffect(() => {
    start.current = performance.now();
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const i = refs.current.findIndex((f) => f?.contentWindow === e.source);
      const data = e.data as { type?: string; path?: string } | null;
      if (i === -1 || !data?.type) return;
      const entry = { at: Math.round(performance.now() - start.current), type: data.type, path: data.path ?? "" };
      setLogs((all) => all.map((l, j) => (j === i ? [...l, entry] : l)));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const hello = () => {
    for (const f of refs.current) f?.contentWindow?.postMessage({ type: "viewer-hello" }, window.location.origin);
  };

  return (
    <>
      <p style={{ margin: "0 0 16px", fontSize: 13 }}>
        <button type="button" onClick={hello} style={{ font: "inherit", padding: "4px 10px", cursor: "pointer" }}>
          Send viewer-hello
        </button>{" "}
        <span style={{ color: "#5b6170" }}>Each frame lists the messages it posts to the viewer. Click links inside a frame to see template-navigate.</span>
      </p>
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
        {frames.map((f, i) => (
          <figure key={f.label} style={{ margin: 0 }}>
            <figcaption style={{ fontSize: 13, marginBottom: 6 }}>{f.label}</figcaption>
            <div style={{ width: f.width * scale, height: f.height * scale, overflow: "hidden", border: "1px solid #c9ccd2", background: "#fff" }}>
              <iframe
                ref={(el) => {
                  refs.current[i] = el;
                }}
                src={src}
                title={`${name} at ${f.label}`}
                width={f.width}
                height={f.height}
                style={{ border: 0, transform: `scale(${scale})`, transformOrigin: "0 0" }}
              />
            </div>
            <ol aria-label={`Messages from the ${f.label} frame`} style={{ margin: "8px 0 0", padding: 0, listStyle: "none", width: f.width * scale, font: "12px/1.5 ui-monospace, monospace", color: "#3b404b" }}>
              {logs[i].length === 0 ? (
                <li style={{ color: "#8a909c" }}>waiting for template-ready…</li>
              ) : (
                logs[i].map((m, k) => (
                  <li key={k}>
                    {(m.at / 1000).toFixed(2)}s {m.type} {m.path}
                  </li>
                ))
              )}
            </ol>
          </figure>
        ))}
      </div>
    </>
  );
}
