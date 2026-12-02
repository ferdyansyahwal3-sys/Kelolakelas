"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { kenaliPerangkat, panduanLayarUtama, type Panduan, type Perangkat } from "@/lib/layarUtama";

/**
 * Popup panduan "taruh KelolaKelas di layar utama HP": di tengah layar, latar di belakangnya gelap dan blur (permintaan Ferdy 2026-12-02).
 * Hanya untuk pengguna yang sudah masuk akun (panel owner dan halaman pengajar).
 * Aturan (HANDOFF-LP bagian 9, diubah Ferdy 2026-12-02):
 *  - Sekali per hari kalender (waktu lokal perangkat) sampai pengguna menekan "Sudah saya tambahkan" (pengakuan, tidak diverifikasi).
 *  - "Nanti" dan X = tutup untuk hari ini. Hari dicatat saat popup tampil, jadi muat ulang di hari yang sama tidak menampilkannya lagi.
 *  - Tidak tampil bila sudah dibuka dari layar utama (standalone), di dalam iframe, dan di halaman di luar daftar putih.
 *  - Langkahnya menyesuaikan perangkat dan browser (iPhone, iPad, HP/tablet Android, komputer): lihat lib/layarUtama.ts.
 *  - Penyimpanan hanya localStorage perangkat (kk_a2hs_sudah, kk_a2hs_terakhir). Bila storage diblokir: sekali per sesi tab, tidak tiap muat.
 *  - Tidak mengirim data apa pun ke server.
 */
const SUDAH = "kk_a2hs_sudah";
const TERAKHIR = "kk_a2hs_terakhir";
const SESI = "kk_a2hs_sesi";
const TUNDA_MS = 5000;

let tampilDiSesi = false; // cadangan terakhir bila localStorage dan sessionStorage sama-sama diblokir

const dua = (n: number) => String(n).padStart(2, "0");
const hariIni = () => { const d = new Date(); return `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`; };

/** undefined = storage tidak bisa dipakai. */
function baca(s: "localStorage" | "sessionStorage", k: string): string | null | undefined {
  try { return window[s].getItem(k); } catch { return undefined; }
}
function tulis(s: "localStorage" | "sessionStorage", k: string, v: string): boolean {
  try { window[s].setItem(k, v); return true; } catch { return false; }
}

/** Hanya halaman di balik login (dijaga middleware): panel owner (kecuali pembayaran) dan halaman pengajar. */
export function halamanBolehPopup(path: string): boolean {
  if (/^\/app\/langganan\/bayar(\/|$)/.test(path)) return false;
  return /^\/(app|pengajar)(\/|$)/.test(path);
}

const deteksi = (): Perangkat => kenaliPerangkat(navigator.userAgent, navigator.platform, navigator.maxTouchPoints);

function layakTampil(): boolean {
  try { if (window.self !== window.top) return false; } catch { return false; }
  if (window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true) return false;
  const sudah = baca("localStorage", SUDAH);
  if (sudah === "1") return false;
  if (baca("localStorage", TERAKHIR) === hariIni()) return false;
  if (sudah === undefined && (baca("sessionStorage", SESI) === "1" || tampilDiSesi)) return false; // storage perangkat diblokir
  return true;
}

function catatTampil() {
  tampilDiSesi = true;
  tulis("sessionStorage", SESI, "1");
  tulis("localStorage", TERAKHIR, hariIni());
}

interface EventPasang extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> }

function IkonBagikan() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style={{ display: "inline-block", verticalAlign: "-2px", margin: "0 2px 0 4px" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12M8 7l4-4 4 4" /><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" />
    </svg>
  );
}

export function PopupLayarUtama() {
  const path = usePathname();
  const [buka, setBuka] = useState(false);
  const [perangkat, setPerangkat] = useState<Perangkat | null>(null);
  const [bisaPasang, setBisaPasang] = useState(false);
  const pasang = useRef<EventPasang | null>(null);
  const kartu = useRef<HTMLDivElement>(null);
  const pathRef = useRef(path);
  pathRef.current = path;

  useEffect(() => {
    const tangkap = (e: Event) => { e.preventDefault(); pasang.current = e as EventPasang; setBisaPasang(true); };
    const terpasang = () => { tulis("localStorage", SUDAH, "1"); setBuka(false); };
    window.addEventListener("beforeinstallprompt", tangkap);
    window.addEventListener("appinstalled", terpasang);
    return () => { window.removeEventListener("beforeinstallprompt", tangkap); window.removeEventListener("appinstalled", terpasang); };
  }, []);

  useEffect(() => {
    setBuka(false);
    if (!halamanBolehPopup(path)) return;
    const t = setTimeout(() => {
      if (!halamanBolehPopup(pathRef.current) || !layakTampil()) return;
      catatTampil();
      setPerangkat(deteksi());
      setBuka(true);
    }, TUNDA_MS);
    return () => clearTimeout(t);
  }, [path]);

  const tutup = useCallback(() => setBuka(false), []);
  useEffect(() => {
    if (!buka) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") tutup(); };
    window.addEventListener("keydown", esc);
    const sebelum = document.activeElement as HTMLElement | null;
    const gulir = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    kartu.current?.focus();
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = gulir; sebelum?.focus?.(); };
  }, [buka, tutup]);

  function sudahDitambahkan() {
    if (!tulis("localStorage", SUDAH, "1")) tampilDiSesi = true;
    setBuka(false);
  }
  async function pasangSekarang() {
    const e = pasang.current;
    if (!e) return;
    try {
      await e.prompt();
      const { outcome } = await e.userChoice;
      if (outcome === "accepted") { tulis("localStorage", SUDAH, "1"); setBuka(false); }
    } catch { /* dialog ditutup pengguna: popup tetap, dia bisa memilih "Nanti" */ }
    pasang.current = null;
    setBisaPasang(false);
  }

  if (!buka || !perangkat) return null;
  const p: Panduan = panduanLayarUtama(perangkat);
  // Tombol pasang hanya muncul bila browser memang menawarkannya (Chrome/Edge/Samsung di Android dan komputer).
  const tombolPasang = bisaPasang && perangkat.peramban !== "dalam_aplikasi";
  return (
    <div className="a2hs" onClick={(e) => { if (e.target === e.currentTarget) tutup(); }}>
      <div ref={kartu} tabIndex={-1} className="a2hs-kartu" role="dialog" aria-modal="true" aria-labelledby="a2hs-judul">
        <button type="button" className="a2hs-x" aria-label="Tutup, tampilkan lagi besok" onClick={tutup}>×</button>
        <span className="a2hs-alat">Terdeteksi: {p.terdeteksi}</span>
        <h2 id="a2hs-judul">{p.judul}</h2>
        <p>{p.ringkas}</p>
        {tombolPasang && <p>Cara tercepat: tekan <b>Pasang sekarang</b> lalu setujui. Atau ikuti langkah ini:</p>}
        <ol>
          {p.langkah.map((baris, i) => (
            <li key={i}>
              {baris.map((x, j) => typeof x === "string" ? x : "tebal" in x ? <b key={j}>{x.tebal}</b> : <IkonBagikan key={j} />)}
            </li>
          ))}
        </ol>
        <p className="a2hs-catatan">{p.catatan}</p>
        <div className="a2hs-aksi">
          {tombolPasang && <button type="button" className="btn" onClick={pasangSekarang}>Pasang sekarang</button>}
          <button type="button" className={tombolPasang ? "btn btn-2" : "btn"} onClick={sudahDitambahkan}>Sudah saya tambahkan</button>
          <button type="button" className="a2hs-nanti" onClick={tutup}>Nanti</button>
        </div>
      </div>
    </div>
  );
}
