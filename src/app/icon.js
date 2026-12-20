import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 20,
          background: "#171426",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#D8B5F2",
          borderRadius: "8px",
          border: "2px solid #C58DEB",
          fontWeight: 800,
          fontFamily: "monospace",
        }}
      >
        A
      </div>
    ),
    {
      ...size,
    }
  );
}
