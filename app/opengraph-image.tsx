import { ImageResponse } from "next/og"

export const alt = "You don't need another app. Monterde Systems"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// The image renderer needs a TTF. Without a browser user agent, Google Fonts returns one.
async function outfit(weight: 400 | 800) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Outfit:wght@${weight}`)).text()
    const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1]
    if (!url) return []
    return [{ name: "Outfit", weight, style: "normal" as const, data: await (await fetch(url)).arrayBuffer() }]
  } catch {
    return [] // The default font still gives a readable card.
  }
}

export default async function Image() {
  const fonts = (await Promise.all([outfit(400), outfit(800)])).flat()
  return new ImageResponse(
    (
      <div
        style={{
          fontFamily: "Outfit",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#141414",
          color: "#e4e4e4",
          padding: "80px",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", fontSize: 104, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
          You don't need another app.
        </div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 28, opacity: 0.8 }}>
          I connect the AI you already use to your business.
        </div>
        <div style={{ display: "flex", position: "absolute", left: 80, bottom: 56, fontSize: 24, opacity: 0.55 }}>
          monterdesystems.xyz
        </div>
      </div>
    ),
    { ...size, ...(fonts.length ? { fonts } : {}) },
  )
}
