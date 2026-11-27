import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "찍먹 IT | 생성형 AI 강의 플랫폼",
    short_name: "찍어먹는 IT",
    description: "배우고, 만들고, 성장하는 웹 기반 IT 강의 플랫폼",
    id: "/",
    lang: "ko",
    scope: "/",
    start_url: "/",
    display: "standalone",
    background_color: "#f8faff",
    theme_color: "#3478f6",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
