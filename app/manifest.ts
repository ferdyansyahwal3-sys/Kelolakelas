import type { MetadataRoute } from "next";

/** Manifest dasar: ikon layar utama dan tombol "Pasang sekarang" di Android. Untuk pemilik usaha (panel). Portal murid punya manifest sendiri (link pribadinya). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/app",
    name: "KelolaKelas",
    short_name: "KelolaKelas",
    description: "Jadwal, kuota, pendaftaran, dan tagihan les dalam satu link.",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#0f1d4d",
    theme_color: "#0f1d4d",
    lang: "id",
    icons: [
      { src: "/ikon/ikon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/ikon/ikon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/ikon/ikon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
