export function SocialCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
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
        <span
          style={{
            color: "#a3a3a3",
            fontSize: 29,
            letterSpacing: "0.04em",
          }}
        >
          Pasi Abhishek
        </span>
        <span
          style={{
            marginTop: 8,
            fontFamily: "Georgia",
            fontSize: 88,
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
            fontSize: 23,
            letterSpacing: "0.11em",
          }}
        >
          AAZAMIRA · SOFTWARE ENGINEER · AUTHOR
        </span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #404040",
          paddingTop: 18,
          color: "#a3a3a3",
          fontSize: 20,
        }}
      >
        <span>Creative technology & storytelling</span>
        <span>pasiabhishek.vercel.app</span>
      </div>
    </div>
  );
}
