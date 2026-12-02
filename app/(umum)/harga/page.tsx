import type { Metadata } from "next";
import Link from "next/link";
import { FaqAkordeon } from "@/components/situs/FaqAkordeon";
import { RevealRoot } from "@/components/situs/Reveal";
import { HargaPaket } from "@/components/situs/HargaPaket";
import { JsonLd } from "@/components/situs/JsonLd";
import { SitusFooter } from "@/components/situs/SitusFooter";
import { SitusNav } from "@/components/situs/SitusNav";
import { INTI, PAKET, PROMO_PELANGGAN, SEMUA_PLAN, TRIAL_HARI, adalahJenis } from "@/lib/paketLangganan";
import { FAQ_HARGA } from "@/lib/situs";

export const metadata: Metadata = {
  title: "Harga · KelolaKelas",
  description: `Dua jenis paket: Guru Les untuk pelatih tunggal dan Agensi/Club untuk banyak pelatih. Coba gratis ${TRIAL_HARI} hari tanpa kartu. Bayar tahunan gratis 2 bulan.`,
  alternates: { canonical: "/harga" },
};

export default function Harga({ searchParams }: { searchParams: { jenis?: string } }) {
  const awalMs = Date.now();
  const jenisAwal = adalahJenis(searchParams.jenis) ? searchParams.jenis : "guru_les";

  return (
    <div className="situs">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "SoftwareApplication", name: "KelolaKelas", applicationCategory: "BusinessApplication", operatingSystem: "Web",
        description: "Aplikasi jadwal, kuota, pendaftaran, dan tagihan untuk pelatih dan pengajar les.",
        offers: SEMUA_PLAN.map((k) => ({ "@type": "Offer", name: `${k.startsWith("guru") ? "Guru Les" : "Agensi/Club"} ${PAKET[k].nama}`, price: PAKET[k].hargaPromo, priceCurrency: "IDR" })),
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ_HARGA.map((x) => ({ "@type": "Question", name: x.t, acceptedAnswer: { "@type": "Answer", text: x.j } })) }} />
      <RevealRoot />
      <div className="s-progres" aria-hidden="true" />
      <SitusNav aktif="harga" />
      <main>
        <section className="h-kepala s-wrap">
          <div className="s-kop">
            <span className="pill"><span className="dot" />Coba gratis {TRIAL_HARI} hari, tanpa kartu</span>
            <h1 className="s-judul" style={{ fontSize: "clamp(34px, 9.4vw, 46px)" }}>Pilih paket yang <span className="redup">pas dengan usahamu</span></h1>
            <p className="s-lead">Dua jenis pengguna, masing-masing tiga paket. Mulai dari yang kecil, naik paket kapan saja dan datamu ikut.</p>
          </div>
        </section>

        <section className="s-bagian" style={{ paddingTop: 28 }}>
          <div className="s-wrap">
            <HargaPaket konfig={PROMO_PELANGGAN} awalMs={awalMs} jenisAwal={jenisAwal} />
            <p className="h-catatan">Harga per bulan untuk langganan KelolaKelas. Murid membayar les langsung ke rekeningmu, tidak lewat KelolaKelas. Perubahan harga tidak berlaku untuk periode yang sudah kamu bayar.</p>
          </div>
        </section>

        <section className="s-bagian" style={{ paddingTop: 0 }}>
          <div className="s-wrap">
            <div className="s-kop"><h2 className="s-h2">Ada di <span className="s-aksen">semua paket</span></h2></div>
            <div className="surface s-kartu"><ul className="h-list" style={{ borderTop: 0, paddingTop: 0, marginTop: 0, display: "grid", gap: 9 }}>
              {INTI.map((x) => <li key={x}><span className="h-ya" aria-hidden="true">✓</span><span>{x}</span></li>)}
            </ul></div>
          </div>
        </section>

        <section className="s-bagian" style={{ paddingTop: 0 }} aria-labelledby="faq-harga">
          <div className="s-wrap">
            <div className="s-kop"><h2 id="faq-harga" className="s-h2">Pertanyaan <span className="s-aksen">soal harga</span></h2></div>
            <FaqAkordeon daftar={FAQ_HARGA} />
          </div>
        </section>

        <section className="s-bagian" style={{ paddingTop: 0 }}>
          <div className="s-wrap">
            <div className="surface s-akhir">
              <h2 className="s-h2">Coba dulu {TRIAL_HARI} hari, <span className="s-aksen">baru putuskan</span></h2>
              <p className="s-p">Tanpa kartu kredit. Buat akun sekitar 5 menit, lalu bagikan link ke murid.</p>
              <div className="s-cta" style={{ justifyContent: "center", marginTop: 0 }}>
                <Link href="/daftar-usaha" className="btn">Coba gratis {TRIAL_HARI} hari</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SitusFooter />
    </div>
  );
}
