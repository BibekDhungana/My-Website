import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/assets/data/data";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(
    join(process.cwd(), "assets/img/heroImage.jpg"),
    "base64"
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 72,
          background: "#070d19",
          color: "#eaf0fa",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 660 }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#62ccff" }}>
            {profile.role.toUpperCase()}
          </div>
          <div style={{ fontSize: 76, marginTop: 20 }}>{profile.name}</div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#9fb2ce" }}>
            Aeroelasticity · UAV design · Flight dynamics · CFD
          </div>
        </div>
        <img
          src={`data:image/jpeg;base64,${portrait}`}
          alt=""
          width={380}
          height={480}
          style={{ objectFit: "cover", borderRadius: 16 }}
        />
      </div>
    ),
    size
  );
}
