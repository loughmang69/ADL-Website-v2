import { ImageResponse } from "next/og";

/**
 * Square brand monogram (accent "ADL" on deep navy) at any pixel size.
 * Matches src/app/icon.tsx and apple-icon.tsx. Used for the web-manifest
 * icons, where Android expects 192px and 512px PNGs at stable URLs.
 */
export function brandIcon(size: number): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0d1f3c",
          color: "#67cbea",
          fontSize: Math.round(size * 0.4),
          fontWeight: 800,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        ADL
      </div>
    ),
    { width: size, height: size },
  );
}
