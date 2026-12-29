import { ImageResponse } from "next/og";

import { chapters, profile, research } from "@/content/profile";

const size = { width: 1200, height: 630 };

// Written to og.png at build time. The name needs its extension, because GitHub Pages picks the file type from it.
export const dynamic = "force-static";

// Mirrors the first screen of the site: the question, then the research path with the PhD step marked.
export function GET() {
    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    width: "100%",
                    height: "100%",
                    padding: "72px 80px",
                    background: "#ffffff",
                    color: "#1b1b19",
                }}
            >
                <div style={{ display: "flex", fontSize: 30, fontWeight: 600 }}>{profile.name}</div>
                <div style={{ display: "flex", fontSize: 58, lineHeight: 1.18, letterSpacing: -1, maxWidth: 1000 }}>
                    {research.question}
                </div>
                <div style={{ display: "flex", gap: 28, fontSize: 28 }}>
                    {chapters.map((c, i) => (
                        <div key={c.id} style={{ display: "flex", gap: 28, color: c.next ? "#c2410c" : "#4c4c48" }}>
                            {c.verb}
                            {i < chapters.length - 1 && <span style={{ color: "#6b6b65" }}>→</span>}
                        </div>
                    ))}
                </div>
            </div>
        ),
        size,
    );
}
