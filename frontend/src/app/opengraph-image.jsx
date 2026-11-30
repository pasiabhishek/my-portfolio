import { ImageResponse } from "next/og";
import { SocialCard } from "@/lib/social-card";

export const alt =
  "Pasi Abhishek, also known as Master Aazam and Aazamira — software engineer and author in Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<SocialCard />, size);
}
