export default function manifest() {
  return {
    name: "Pasi Abhishek | Master Aazam",
    short_name: "Pasi Abhishek",
    description:
      "Official portfolio of Pasi Abhishek, known as Master Aazam and founder of Aazamira.",
    start_url: "/",
    scope: "/",
    icons: [
      {
        src: "/favicon/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/favicon/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
    theme_color: "#050505",
    background_color: "#050505",
    display: "standalone",
  };
}
