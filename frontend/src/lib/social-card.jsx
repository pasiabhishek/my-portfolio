import { readFile } from "node:fs/promises";
import { join } from "node:path";

const profileImageData = readFile(
  join(process.cwd(), "public/images/profile/pasi-abhishek-master-aazam.jpg"),
).then((image) => `data:image/jpeg;base64,${image.toString("base64")}`);

export async function SocialCard() {
  const photo = await profileImageData;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "64px 76px",
        backgroundColor: "#050505",
        color: "#f5f5f5",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          flex: 1,
          paddingRight: 48,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#a3a3a3",
            fontSize: 22,
            letterSpacing: "0.24em",
          }}
        >
          <span>PORTFOLIO</span>
          <span style={{ letterSpacing: "0.08em" }}>MUMBAI, INDIA</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ color: "#a3a3a3", fontSize: 29, letterSpacing: "0.04em" }}>
            Pasi Abhishek
          </span>
          <span
            style={{
              marginTop: 8,
              fontFamily: "Georgia",
              fontSize: 76,
              letterSpacing: "-0.045em",
              lineHeight: 1,
            }}
          >
            Master Aazam
          </span>
          <span
            style={{
              marginTop: 12,
              color: "#a3a3a3",
              fontSize: 19,
              letterSpacing: "0.08em",
            }}
          >
            FOUNDER, AAZAMIRA · SOFTWARE ENGINEER · AUTHOR
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #404040",
            paddingTop: 18,
            color: "#a3a3a3",
            fontSize: 18,
          }}
        >
          <span>Creative technology &amp; storytelling</span>
          <span>pasiabhishek.vercel.app</span>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo}
        alt="Portrait of Pasi Abhishek"
        width={350}
        height={490}
        style={{
          width: 350,
          height: 490,
          objectFit: "cover",
          objectPosition: "center 30%",
          borderRadius: 24,
          border: "2px solid #404040",
        }}
      />
    </div>
  );
}
