import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SPHERE_THEME } from "@/components/art";
import { formatStudy, getProfession } from "@/data/professions";

export const alt = "Профессия — Атлас профессий";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProfession(slug);
  const theme = p ? SPHERE_THEME[p.sphere] : { from: "#2f5bea", to: "#6366f1" };

  const [bold, regular] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/DejaVuSans-Bold.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/DejaVuSans.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          background: `linear-gradient(135deg, ${theme.from} 0%, ${theme.to} 100%)`,
          color: "#ffffff",
          fontFamily: "DejaVu",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.22)",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {p ? p.sphere : "Атлас профессий"}
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, opacity: 0.9 }}>profatlas.me</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 1020 }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.12 }}>
            {p ? p.name : "Атлас профессий"}
          </div>
          {p && (
            <div style={{ fontSize: 28, fontWeight: 400, lineHeight: 1.38, color: "rgba(255,255,255,0.92)" }}>
              {p.short}
            </div>
          )}
        </div>

        {p && (
          <div style={{ display: "flex", gap: 18 }}>
            <div
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 16,
                background: "rgba(0,0,0,0.22)",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              {`Учиться: ${formatStudy(p.study.years)}`}
            </div>
            <div
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 16,
                background: "rgba(0,0,0,0.22)",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              {`ЕНТ: ${p.ent}`}
            </div>
          </div>
        )}
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "DejaVu", data: bold, weight: 700, style: "normal" },
        { name: "DejaVu", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
