import { ImageResponse } from "next/og";
import { themesConfig } from "@/config/themes.config";
import { siteConfig } from "@/config/site.config";

export function GET() {
  const theme = themesConfig.themes[siteConfig.brand.activeTheme].tokens;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: theme.background,
          borderRadius: "40px",
          border: `10px solid ${theme.accent}`,
          color: theme.foreground,
          fontSize: "86px",
          fontWeight: 700,
          letterSpacing: "-0.05em",
          position: "relative",
        }}
      >
        BL
        <div
          style={{
            position: "absolute",
            top: "26px",
            right: "26px",
            width: "22px",
            height: "22px",
            borderRadius: "999px",
            backgroundColor: theme.accent,
          }}
        />
      </div>
    ),
    { width: 192, height: 192 },
  );
}
