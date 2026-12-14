import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Атлас профессий — выбери, кем стать";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #2f5bea 0%, #6366f1 100%)",
          color: "#ffffff",
          fontFamily: "DejaVu",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            fontWeight: 700,
            opacity: 0.92,
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              background: "#F4C95D",
            }}
          />
          <span>profatlas.me</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 960 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.12 }}>
            Атлас профессий
          </div>
          <div style={{ fontSize: 32, fontWeight: 400, lineHeight: 1.35, color: "rgba(255,255,255,0.9)" }}>
            60+ профессий, зарплаты и вакансии по городам, тест Климова и поиск вузов
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {["RU / KK / EN", "Тест за 5 минут", "Живые вакансии hh"].map((pill) => (
            <div
              key={pill}
              style={{
                padding: "12px 24px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.18)",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              {pill}
            </div>
          ))}
        </div>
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
