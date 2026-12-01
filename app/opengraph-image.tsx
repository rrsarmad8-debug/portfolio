import { ImageResponse } from "next/og";
import { project, site } from "@/content/site";

export const alt = `${site.name}, ${site.role}: ${project.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f4f0",
          color: "#111214",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 20, letterSpacing: 3, color: "#5f636b" }}>
          <div style={{ width: 10, height: 10, borderRadius: 2, background: "#e2733a" }} />
          SOFTWARE DEVELOPMENT PROJECT CASE STUDY
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", fontSize: 66, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2, maxWidth: 1000 }}>
            {project.title}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#2b2d31" }}>{`${site.name} · ${site.role}`}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 22 }}>
          {[project.name, project.timeline.short].map((t) => (
            <div key={t} style={{ display: "flex", padding: "10px 18px", borderRadius: 999, border: "1px solid #cdc9bf", background: "#fff" }}>
              {t}
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 18px", borderRadius: 999, background: "#e1f2e9", color: "#12704b" }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#1f9d66" }} />
            {project.status.development}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 18px", borderRadius: 999, background: "#e4edfb", color: "#2559b8" }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#3b7bea" }} />
            {project.status.uat}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
