import { ImageResponse } from "next/og";
import { themesConfig } from "@/config/themes.config";
import { siteConfig } from "@/config/site.config";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: "6px",
          border: `2px solid ${theme.accent}`,
          color: theme.foreground,
          fontSize: "15px",
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        BL
      </div>
    ),
    { ...size },
  );
}
