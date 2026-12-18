import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Open Graph size recommended by LinkedIn, Facebook and X. */
export const OG_SIZE = { width: 1200, height: 630 };

/** ohenry.dev design tokens (see src/css/globals.css). */
const COLORS = {
  oliveDarker: "#2c362a",
  oliveDark: "#3a4538",
  olive: "#4d5d4a",
  oliveLight: "#6b7a68",
  amber: "#d9a566",
  amberLight: "#e6c08c",
  paper: "#f5efe6",
};

interface OgCardProps {
  /** Small label above the title, e.g. "ohenry.dev" or "ohenry.dev / blog". */
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Pills under the subtitle. The first one is highlighted in amber. */
  tags?: string[];
  /** Line at the bottom, e.g. a post date. */
  footer?: string;
}

async function loadAvatar(): Promise<string> {
  const file = await readFile(join(process.cwd(), "src/assets/og-avatar.png"));
  return `data:image/png;base64,${file.toString("base64")}`;
}

/** Renders the shared preview card: same look as the LinkedIn banner. */
export async function renderOgCard({ eyebrow, title, subtitle, tags = [], footer }: OgCardProps) {
  const avatar = await loadAvatar();
  const titleSize = title.length > 60 ? 54 : title.length > 36 ? 62 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: `linear-gradient(110deg, ${COLORS.oliveDarker} 0%, ${COLORS.oliveDark} 50%, #435241 100%)`,
          color: COLORS.paper,
          fontFamily: "sans-serif",
        }}
      >
        {/* organic blob echoing the site's avatar shape */}
        <div
          style={{
            position: "absolute",
            left: -120,
            top: -90,
            width: 560,
            height: 520,
            borderRadius: "48% 52% 44% 56% / 55% 45% 55% 45%",
            background: COLORS.amber,
            opacity: 0.14,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -80,
            bottom: -140,
            width: 420,
            height: 380,
            borderRadius: "55% 45% 50% 50% / 45% 55% 45% 55%",
            background: COLORS.amberLight,
            opacity: 0.08,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", padding: "0 72px", gap: 56, width: "100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatar}
            width={230}
            height={230}
            alt=""
            style={{
              borderRadius: "46% 54% 50% 50% / 52% 48% 52% 48%",
              border: `6px solid ${COLORS.amber}`,
              objectFit: "cover",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: 26, letterSpacing: 6, color: COLORS.amber, marginBottom: 18 }}>
              {eyebrow}
            </div>
            <div style={{ fontSize: titleSize, fontWeight: 700, lineHeight: 1.08 }}>{title}</div>
            {subtitle && (
              <div style={{ fontSize: 30, color: COLORS.amberLight, marginTop: 22, lineHeight: 1.3 }}>
                {subtitle}
              </div>
            )}
            {tags.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 30 }}>
                {tags.map((tag, i) => (
                  <div
                    key={tag}
                    style={{
                      fontSize: 20,
                      padding: "7px 16px",
                      borderRadius: 999,
                      color: i === 0 ? COLORS.oliveDarker : COLORS.paper,
                      background: i === 0 ? COLORS.amber : "rgba(107, 122, 104, 0.5)",
                      border: `1px solid ${i === 0 ? COLORS.amber : "rgba(230, 192, 140, 0.3)"}`,
                    }}
                  >
                    {tag}
                  </div>
                ))}
              </div>
            )}
            {footer && <div style={{ fontSize: 24, color: "#c4b5a6", marginTop: 34 }}>{footer}</div>}
          </div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
