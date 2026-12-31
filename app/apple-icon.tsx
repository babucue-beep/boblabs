import { ImageResponse } from "next/og";
import { themesConfig } from "@/config/themes.config";
import { siteConfig } from "@/config/site.config";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          borderRadius: "36px",
          border: `8px solid ${theme.accent}`,
          color: theme.foreground,
          fontSize: "78px",
          fontWeight: 700,
          letterSpacing: "-0.05em",
          position: "relative",
        }}
      >
        BL
        <div
          style={{
            position: "absolute",
            top: "24px",
            right: "24px",
            width: "20px",
            height: "20px",
            borderRadius: "999px",
            backgroundColor: theme.accent,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
