// Murni (tanpa DOM): mengenali perangkat + browser dari user agent, lalu memberi langkah "taruh di layar utama" yang sesuai.
// Nama menu bisa sedikit berbeda antar versi browser; ubah di sini saja.

export type Alat = "iphone" | "ipad" | "hp_android" | "tablet_android" | "komputer";
export type Peramban = "safari" | "chrome" | "edge" | "firefox" | "samsung" | "dalam_aplikasi" | "lain";
export interface Perangkat { alat: Alat; peramban: Peramban; mac: boolean }

export function kenaliPerangkat(ua: string, platform: string, titikSentuh: number): Perangkat {
  const android = /Android/i.test(ua);
  const iphone = !android && /iPhone|iPod/.test(ua);
  // iPadOS dalam mode desktop melapor sebagai Mac, bedanya layar sentuh.
  const ipad = !android && !iphone && (/iPad/.test(ua) || (platform === "MacIntel" && titikSentuh > 1));
  // Tablet Android: UA tanpa "Mobile", atau meminta situs desktop (platform Linux ARM + layar sentuh).
  const tabletDesktop = !android && !iphone && !ipad && /Linux (arm|aarch)/i.test(platform) && titikSentuh > 1;
  const alat: Alat = iphone ? "iphone" : ipad ? "ipad" : android ? (/Mobile/i.test(ua) ? "hp_android" : "tablet_android") : tabletDesktop ? "tablet_android" : "komputer";
  const mac = alat === "komputer" && /Mac/i.test(platform || ua);

  let peramban: Peramban;
  if (/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Line\/|; wv\)/i.test(ua)) peramban = "dalam_aplikasi";
  else if (/SamsungBrowser/i.test(ua)) peramban = "samsung";
  else if (/Edg\/|EdgA\/|EdgiOS\//.test(ua)) peramban = "edge";
  else if (/Firefox\/|FxiOS\//.test(ua)) peramban = "firefox";
  else if (/OPR\/|OPT\//.test(ua)) peramban = "lain";
  else if (/CriOS\/|Chrome\//.test(ua)) peramban = "chrome";
  else if (/Safari\//.test(ua)) peramban = "safari";
  else peramban = "lain";

  return { alat, peramban, mac };
}

const NAMA_ALAT: Record<Alat, string> = { iphone: "iPhone", ipad: "iPad", hp_android: "HP Android", tablet_android: "Tablet Android", komputer: "Komputer" };
const NAMA_PERAMBAN: Record<Peramban, string> = { safari: "Safari", chrome: "Chrome", edge: "Edge", firefox: "Firefox", samsung: "Samsung Internet", dalam_aplikasi: "browser di dalam aplikasi", lain: "browser lain" };

/** Potongan teks; `tebal` untuk nama tombol/menu. */
export type Teks = Array<string | { tebal: string } | { ikon: "bagikan" }>;
export interface Panduan { terdeteksi: string; judul: string; ringkas: string; langkah: Teks[]; catatan: string }

const t = (tebal: string) => ({ tebal });
const BAGIKAN = { ikon: "bagikan" as const };

export function panduanLayarUtama({ alat, peramban, mac }: Perangkat): Panduan {
  const komputer = alat === "komputer";
  const tablet = alat === "ipad" || alat === "tablet_android";
  const ios = alat === "iphone" || alat === "ipad";
  const dasar = {
    terdeteksi: `${komputer && mac ? "Komputer Mac" : NAMA_ALAT[alat]} · ${NAMA_PERAMBAN[peramban]}`,
    judul: komputer ? "Pasang KelolaKelas di komputer" : `Taruh KelolaKelas di layar utama ${tablet ? "tablet" : "HP"}`,
    ringkas: komputer ? "Biar tinggal klik dari ikonnya, tanpa cari-cari link lagi." : "Biar tinggal ketuk ikonnya, tanpa cari-cari link lagi.",
  };
  const hasilIkon = `Selesai. Ikon KelolaKelas muncul di layar utama ${tablet ? "tablet" : "HP"} kamu, ketuk untuk membukanya.`;

  if (peramban === "dalam_aplikasi") {
    return {
      ...dasar,
      langkah: [
        ["Kamu sedang membuka halaman ini dari dalam aplikasi lain. Ketuk menu ", t("⋯"), " atau ", t("⋮"), " di pojok layar."],
        ["Pilih ", t(ios ? "Buka di Safari" : "Buka di Chrome"), " atau ", t("Buka di browser"), "."],
        ["Masuk ke akunmu di browser itu. Panduan lanjutannya akan muncul sesuai perangkatmu."],
      ],
      catatan: "Aplikasi seperti Instagram atau TikTok tidak bisa menaruh ikon di layar utama.",
    };
  }

  if (ios) {
    const safari = peramban === "safari";
    return {
      ...dasar,
      langkah: [
        safari
          ? alat === "ipad"
            ? ["Ketuk tombol ", t("Bagikan"), BAGIKAN, " di kanan atas, sebelah alamat web."]
            : ["Ketuk tombol ", t("Bagikan"), BAGIKAN, " di bilah bawah Safari. Kalau tidak terlihat, ketuk ", t("⋯"), " dulu."]
          : ["Ketuk tombol ", t("Bagikan"), BAGIKAN, " di sebelah alamat web, atau lewat menu browser."],
        ["Geser daftar pilihannya ke bawah, lalu pilih ", t("Tambah ke Layar Utama"), "."],
        ["Biarkan namanya ", t("KelolaKelas"), ", lalu ketuk ", t("Tambah"), " di kanan atas."],
      ],
      catatan: safari ? hasilIkon : `${hasilIkon} Kalau pilihannya tidak ada, buka halaman ini di Safari.`,
    };
  }

  if (!komputer) {
    if (peramban === "samsung") {
      return {
        ...dasar,
        langkah: [
          ["Ketuk menu ", t("≡"), " di pojok kanan bawah."],
          ["Pilih ", t("Tambahkan halaman ke"), ", lalu ", t("Layar Awal"), "."],
          ["Ketuk ", t("Tambahkan"), " untuk menyetujui."],
        ],
        catatan: hasilIkon,
      };
    }
    return {
      ...dasar,
      langkah: [
        ["Ketuk menu ", t("⋮"), peramban === "firefox" || peramban === "edge" ? " atau menu browser." : ` di pojok kanan atas${tablet ? " layar tablet" : ""}.`],
        ["Pilih ", t("Tambahkan ke layar utama"), " atau ", t("Instal aplikasi"), "."],
        ["Ketuk ", t("Instal"), " atau ", t("Tambahkan"), " untuk menyetujui."],
      ],
      catatan: hasilIkon,
    };
  }

  const tombolSimpan = mac ? "⌘ + D" : "Ctrl + D";
  if (peramban === "chrome") {
    return {
      ...dasar,
      langkah: [
        ["Lihat ujung kanan kotak alamat web, klik ikon ", t("Instal"), " (gambar layar dengan panah ke bawah)."],
        ["Kalau ikonnya tidak ada, klik menu ", t("⋮"), " di kanan atas, pilih ", t("Transmisikan, simpan, dan bagikan"), ", lalu ", t("Instal halaman sebagai aplikasi"), "."],
        ["Klik ", t("Instal"), ". KelolaKelas terbuka di jendela sendiri."],
      ],
      catatan: `Selesai. Buka lagi lewat ikon KelolaKelas di ${mac ? "Launchpad atau Dock" : "menu Start atau desktop"}.`,
    };
  }
  if (peramban === "edge") {
    return {
      ...dasar,
      langkah: [
        ["Klik menu ", t("⋯"), " di kanan atas Edge."],
        ["Pilih ", t("Aplikasi"), ", lalu ", t("Instal situs ini sebagai aplikasi"), "."],
        ["Klik ", t("Instal"), ". Kalau ditawari, centang sematkan ke bilah tugas."],
      ],
      catatan: `Selesai. Buka lagi lewat ikon KelolaKelas di ${mac ? "Launchpad atau Dock" : "menu Start atau bilah tugas"}.`,
    };
  }
  if (peramban === "safari" && mac) {
    return {
      ...dasar,
      langkah: [
        ["Klik menu ", t("File"), " (Berkas) di bilah paling atas layar."],
        ["Pilih ", t("Tambahkan ke Dock"), "."],
        ["Klik ", t("Tambah"), ". Ikon KelolaKelas muncul di Dock."],
      ],
      catatan: "Menu ini ada mulai macOS Sonoma. Di versi lebih lama, tekan ⌘ + D untuk menyimpannya sebagai bookmark.",
    };
  }
  return {
    ...dasar,
    judul: "Simpan KelolaKelas di komputer",
    langkah: [
      ["Tekan ", t(tombolSimpan), " untuk menyimpan halaman ini sebagai bookmark."],
      ["Pilih folder ", t("Bilah bookmark"), " supaya selalu terlihat."],
      ["Klik ", t("Simpan"), "."],
    ],
    catatan: "Browser ini belum bisa memasang web sebagai aplikasi. Kalau mau ikon sendiri, buka KelolaKelas di Chrome atau Edge.",
  };
}
