import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site.config";
import { themesConfig } from "@/config/themes.config";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const alt = `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`;

export default function OpenGraphImage() {
  const theme = themesConfig.themes[themesConfig.defaultThemeId].tokens;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: theme.background,
          color: theme.foreground,
          border: `1px solid ${theme.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              border: `2px solid ${theme.accent}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: theme.accent,
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            B
          </div>
          <div style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            {siteConfig.brand.name}
          </div>
          <div style={{ fontSize: "20px", color: theme.mutedForeground }}>
            {`· ${siteConfig.owner.displayName}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            What&apos;s the bottleneck in your business today?
          </div>
          <div style={{ fontSize: "26px", color: theme.mutedForeground, lineHeight: 1.4 }}>
            {siteConfig.brand.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${theme.border}`,
            paddingTop: "28px",
            fontSize: "20px",
            color: theme.mutedForeground,
          }}
        >
          <div style={{ color: theme.accent, fontWeight: 600 }}>
            ClearDeed · Haulix · Scholara X · Cadastral
          </div>
          <div>{`@${siteConfig.contact.githubHandle}`}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
