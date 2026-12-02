import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Manifest portal murid: start_url = link pribadi murid itu sendiri, supaya "tambah ke layar utama" di Android membuka portal yang sama
 * (bukan panel owner). Tidak membaca database dan tidak mencatat token; token hanya dipantulkan dari alamat yang sama dengan halamannya.
 * Bentuk slug/token divalidasi supaya tidak bisa dipakai menyisipkan alamat lain.
 */
export function GET(_req: Request, { params }: { params: { slug: string; token: string } }) {
  const aman = /^[A-Za-z0-9_-]{1,120}$/;
  if (!aman.test(params.slug) || !aman.test(params.token)) return new NextResponse(null, { status: 404 });
  const awal = `/u/${params.slug}/murid/${params.token}`;
  return NextResponse.json(
    {
      id: awal,
      name: "KelolaKelas",
      short_name: "Portal murid",
      start_url: awal,
      scope: awal,
      display: "standalone",
      background_color: "#0f1d4d",
      theme_color: "#0f1d4d",
      lang: "id",
      icons: [
        { src: "/ikon/ikon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/ikon/ikon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      ],
    },
    { headers: { "content-type": "application/manifest+json", "cache-control": "private, no-store", "referrer-policy": "no-referrer", "x-robots-tag": "noindex" } },
  );
}
