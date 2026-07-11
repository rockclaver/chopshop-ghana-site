import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#16130F",
          borderRadius: 7,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M12.4 1.6c.6 2.4-.4 3.9-1.8 5.4-1.6 1.7-3.3 3.5-3.3 6.4a5.3 5.3 0 0 0 5.2 5.4c-.9-1-1.2-2-.9-3.1.3-1 .9-1.7 1.6-2.5.4 1 .9 1.6 1.6 2.2 1 .9 1.6 1.9 1.6 3.3a5.3 5.3 0 0 1-5.3 5.3A8.1 8.1 0 0 1 3 15.9C3 9.7 8 7.4 9.9 4.9c1-1.3 1.6-2.1 2.5-3.3Z"
            fill="url(#g)"
          />
          <defs>
            <linearGradient id="g" x1="3" y1="1.6" x2="17.5" y2="22.9" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E8A33D" />
              <stop offset="1" stopColor="#D8402E" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    ),
    { ...size },
  );
}
