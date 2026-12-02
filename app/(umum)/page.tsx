import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { FaqAkordeon } from "@/components/situs/FaqAkordeon";
import { FiturGrid, type Fitur } from "@/components/situs/FiturGrid";
import { HargaPaket } from "@/components/situs/HargaPaket";
import { JsonLd } from "@/components/situs/JsonLd";
import { HeroPonsel } from "@/components/situs/HeroPonsel";
import { PreviewApp } from "@/components/situs/PreviewApp";
import { RevealRoot } from "@/components/situs/Reveal";
import { SitusFooter } from "@/components/situs/SitusFooter";
import { SitusNav } from "@/components/situs/SitusNav";
import { PAKET, PROMO_PELANGGAN, TRIAL_HARI, singkatRupiah } from "@/lib/paketLangganan";
import { GRACE_HARI, TANGGUH_HARI } from "@/lib/langganan";
import { FAQ_LANDING } from "@/lib/situs";

export const metadata: Metadata = {
  title: "KelolaKelas · Jadwal, bukti bayar, dan sisa sesi les dalam satu link",
  description: `Aplikasi untuk pelatih dan pengajar les. Murid daftar, pilih slot, dan unggah bukti bayar lewat satu link; kamu tinggal cek dan ACC. Coba gratis ${TRIAL_HARI} hari tanpa kartu.`,
  alternates: { canonical: "/" },
  openGraph: { title: "KelolaKelas", description: `Murid daftar dan pilih jadwal sendiri lewat satu link. Coba gratis ${TRIAL_HARI} hari tanpa kartu.`, type: "website", locale: "id_ID" },
};

const HARGA_MULAI = singkatRupiah(PAKET.guru_mulai.hargaPromo);

const MASALAH = [
  { n: "01", ikon: "cal", judul: "Jadwal berantakan di WhatsApp", isi: "Murid tanya jam kosong lewat chat, kamu cek catatan, lalu balas satu per satu. Jam kosong sebenarnya cuma ada di kepalamu." },
  { n: "02", ikon: "users", judul: "Kuota tidak jelas", isi: "Kelas grup kelebihan murid, atau slot privat bentrok karena ada yang lupa dicatat." },
  { n: "03", ikon: "bill", judul: "Lupa siapa yang sudah bayar", isi: "Bukti transfer tercecer di chat, sisa sesi dihitung manual, dan akhir bulan bingung rekapnya." },
];

const LANGKAH = [
  { n: "1", judul: "Buat akun dan atur usahamu", isi: "Isi nama usaha, jadwal, paket les, dan rekening. Buat akun sekitar 5 menit." },
  { n: "2", judul: "Bagikan satu link", isi: "Taruh di bio Instagram atau grup WhatsApp. Murid melihat slot kosong dan paketmu." },
  { n: "3", judul: "Murid daftar, kamu ACC", isi: "Murid mengisi data, transfer ke rekeningmu, lalu mengunggah bukti. Kamu cek, ACC satu klik, dan murid, tagihan, serta slot langsung terbentuk." },
];

const PERSONA = [
  {
    judul: "Kamu mengajar sendiri", jenis: "guru_les", tombol: "Coba gratis sebagai Guru Les",
    butir: [
      "Murid melihat jam kosong dan mendaftar sendiri, kamu tidak lagi jadi pusat tanya jawab jadwal.",
      "Bukti bayar masuk ke satu daftar, bukan tercecer di chat.",
      "Sisa sesi dihitung dari absensi, jadi tidak perlu hitung ulang di buku.",
      "Murid cek sisa sesi dan mengajukan izin dari link pribadinya.",
      "Pengingat perpanjangan lewat email, plus tombol WhatsApp yang siap kamu kirim.",
    ],
  },
  {
    judul: "Kamu punya pelatih lain", jenis: "agensi", tombol: "Coba gratis sebagai Agensi",
    butir: [
      "Tiap pelatih punya halaman jadwalnya sendiri.",
      "Pelatih berhalangan? Ganti pelatih dan tukar jadwal lewat pengajuan; kamu setujui atau tolak, murid dan pelatih mendapat kabar.",
      "Slot penuh tidak bisa dipilih dan jam pelatih yang bentrok ditolak sistem.",
      "Gaji atau bagi hasil dihitung dari pembayaran murid yang sudah lunas. Transfer gajinya tetap kamu lakukan sendiri.",
      "Rekap per pelatih dan ekspor CSV.",
    ],
  },
];

const BANDING = [
  { k: "Cari jam kosong", lama: "Balas chat satu per satu, cek catatan", baru: "Murid lihat slot kosong sendiri di satu link" },
  { k: "Pembayaran", lama: "Bukti transfer tercecer di chat", baru: "Murid unggah bukti, masuk ke daftar ACC" },
  { k: "Sisa sesi", lama: "Dicatat di buku dan dijumlahkan sendiri", baru: "Sisa sesi dihitung sistem dari absensi" },
  { k: "Menagih perpanjangan", lama: "Ingat sendiri, kirim chat satu per satu", baru: "Pengingat email ke murid yang punya email, plus tombol WhatsApp siap kirim" },
  { k: "Rekap pemasukan", lama: "Dijumlah manual di akhir bulan", baru: "Rekap terisi dari tagihan yang sudah lunas" },
];

const FITUR: Fitur[] = [
  { ikon: "link", judul: "Halaman usaha dan link pendaftaran", isi: "Satu link berisi pelatih, paket, aturan sesi, dan slot kosong. Bagikan ke grup atau bio." },
  { ikon: "cal", judul: "Slot dan kuota yang dihitung sistem", isi: "Status Tersedia, Sisa, dan Penuh dihitung dari kuota. Slot penuh tidak bisa dipilih murid." },
  { ikon: "inbox", judul: "Pendaftaran, bukti bayar, dan ACC", isi: "Murid daftar, transfer ke rekeningmu, dan unggah bukti. Kamu cek dan ACC dari satu daftar." },
  { ikon: "users", judul: "Link pribadi untuk murid", isi: "Tiap murid punya link sendiri untuk melihat sisa sesi, jadwal, tagihan, dan mengajukan izin, tanpa akun." },
  { ikon: "check", judul: "Absensi dan sesi pengganti", isi: "Hadir, izin, alpa dengan satu ketukan. Sesi pengganti mengikuti aturan yang kamu atur." },
  { ikon: "bill", judul: "Tagihan dan pengingat", isi: "Tandai lunas, terima atau tolak bukti, kirim pengingat lewat email atau tombol WhatsApp." },
  { ikon: "chart", judul: "Rekap pemasukan", isi: "Pemasukan per bulan, paket, dan pengajar terisi dari tagihan lunas. Bisa diekspor ke CSV." },
  { ikon: "tag", judul: "Paket, promo, dan referral", isi: "Atur paket les (jumlah sesi, masa berlaku, harga). Kode promo dan referral tersedia mulai paket Tumbuh.", label: "Mulai paket Tumbuh" },
  { ikon: "bell", judul: "Pemberitahuan ke murid", isi: "Kirim kabar ke semua murid atau satu sesi, tampil di link pribadi murid.", label: "Mulai paket Tumbuh" },
  { ikon: "coach", judul: "Banyak pelatih dan bagi hasil", isi: "Undang pelatih; tiap pelatih punya halaman jadwal. Gaji dihitung dari pembayaran lunas (transfer gaji tetap kamu lakukan sendiri).", tim: true },
  { ikon: "arrow", judul: "Ganti pelatih dan tukar jadwal", isi: "Pelatih mengajukan, kamu setujui atau tolak, murid dan pelatih mendapat kabar.", tim: true },
  { ikon: "doc", judul: "Ekspor data kapan saja", isi: "Data murid dan tagihan milikmu bisa diekspor ke CSV." },
  { ikon: "chart", judul: "Ringkasan Pagi", isi: "Setiap pagi: berapa sesi, murid, bukti bayar yang perlu dicek, dan kelas yang hampir penuh." },
];

const COCOK = [
  "Kamu pelatih atau pengajar yang mengatur jadwal dan tagihan sendiri",
  "Usahamu renang, yoga, pilates, gym PT, badminton, tenis, bela diri, musik, bimbel, atau tari",
  "Murid sering bertanya jam kosong lewat WhatsApp",
  "Kamu punya tim pelatih dan butuh jadwal serta bagi hasil yang jelas",
];
const BUKAN = [
  "Kamu menyewakan lapangan atau ruangan per jam",
  "Usahamu memakai sistem membership bulanan tanpa kuota sesi",
  "Kamu butuh kasir toko atau stok barang",
  "Kamu mencari aplikasi yang menahan dan menyalurkan uang les (uang murid langsung ke rekeningmu)",
  "Kamu butuh murid membayar otomatis lewat aplikasi (saat ini murid transfer ke rekeningmu dan mengunggah bukti)",
];

const JAMINAN = [
  { ikon: "doc", judul: "Data tetap milikmu", isi: "Ekspor data murid dan tagihan ke CSV kapan saja. Tidak ada penguncian." },
  { ikon: "bill", judul: "Uang les tidak kami tahan", isi: "Murid transfer langsung ke rekeningmu. KelolaKelas hanya mencatat dan memeriksa bukti." },
  { ikon: "bell", judul: "Berhenti tanpa mendadak", isi: `Kalau langgananmu berakhir ada masa tenggang ${GRACE_HARI} hari, lalu ${TANGGUH_HARI} hari hanya lihat dan ekspor. Masa coba yang habis tanpa langganan langsung ditutup.` },
  { ikon: "users", judul: "Data murid dibatasi seperlunya", isi: "Kami hanya menyimpan yang dibutuhkan untuk menjalankan les. Link pribadi murid berupa kode acak dan bukti bayar disimpan privat. Detail di Kebijakan Privasi." },
];

export default function Landing() {
  const awalMs = Date.now();
  const ctaUji = `Coba gratis ${TRIAL_HARI} hari`;

  return (
    <div className="situs s-landing">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "KelolaKelas", applicationCategory: "BusinessApplication", operatingSystem: "Web", description: "Aplikasi jadwal, kuota, pendaftaran, dan tagihan untuk pelatih dan pengajar les." }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ_LANDING.map((x) => ({ "@type": "Question", name: x.t, acceptedAnswer: { "@type": "Answer", text: x.j } })) }} />
      <RevealRoot />
      <div className="s-progres" aria-hidden="true" />
      <SitusNav landing />

      <main>
        <section className="s-hero" aria-labelledby="judul-utama">
          <div className="s-hero-bg" aria-hidden="true"><i className="s-orb s-orb-1" /><i className="s-orb s-orb-2" /><i className="s-garis-bg" /></div>
          <div className="s-wrap s-hero-grid">
            <div className="s-hero-teks">
              <span className="pill s-pop s-pill-audiens" style={{ animationDelay: "0.04s" }}><span className="dot" />Untuk pelatih dan guru les</span>
              <h1 id="judul-utama" className="s-judul">
                <span className="s-baris" style={{ animationDelay: "0.12s" }}>Berhenti balas chat</span>
                <span className="s-baris redup" style={{ animationDelay: "0.26s" }}>&ldquo;jam kosongnya kapan, Kak?&rdquo;</span>
              </h1>
              <p className="s-lead s-pop" style={{ animationDelay: "0.42s" }}>
                KelolaKelas bantu pelatih dan guru les mengurus jadwal dan pendaftaran lewat satu link. Murid lihat slot kosong, daftar, dan unggah bukti bayar sendiri, kamu tinggal cek dan ACC.
              </p>
              <div className="s-cta s-pop" style={{ animationDelay: "0.6s" }}>
                <Link href="/daftar-usaha" className="btn s-kilau">{ctaUji} <Icon name="arrow" className="ic" /></Link>
                <a href="#preview" className="btn btn-2">Lihat tampilan aplikasi</a>
              </div>
            </div>
            <HeroPonsel />
          </div>
        </section>

        <div className="s-pembatas" />

        <section className="s-bagian" aria-labelledby="masalah">
          <div className="s-wrap">
            <div className="s-kop s-kop-tengah" data-reveal>
              <span className="pill"><span className="dot" />Masalahnya</span>
              <h2 id="masalah" className="s-h2">Kenapa Ngatur Les<br /><span className="s-aksen">Sering Bikin Capek?</span></h2>
              <p className="s-p">Bukan karena kamu kurang rapi. Tapi jadwal, kuota, dan pembayaran tersebar di chat, buku, dan kepala.</p>
            </div>
            <div className="s-3">
              {MASALAH.map((m, i) => (
                <article key={m.n} className="surface s-kartu s-hover s-masalah" data-reveal data-delay={i + 1}>
                  <span className="s-besar-no">{m.n}</span>
                  <span className="s-ikon"><Icon name={m.ikon} /></span>
                  <h3>{m.judul}</h3>
                  <p>{m.isi}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="s-pembatas" />

        <section className="s-bagian" aria-labelledby="cara">
          <div className="s-wrap">
            <div className="s-kop s-kop-tengah" data-reveal>
              <span className="pill"><span className="dot" />Cara kerjanya</span>
              <h2 id="cara" className="s-h2">Tiga langkah, <span className="s-aksen">tanpa install</span></h2>
              <p className="s-p">Dari buat akun sampai murid pertama mendaftar.</p>
            </div>
            <ol className="s-3 s-langkah">
              {LANGKAH.map((l, i) => (
                <li key={l.n} className="surface s-kartu s-hover" data-reveal data-delay={i + 1}>
                  <span className="s-no-langkah" aria-hidden="true">{l.n}</span>
                  <h3>{l.judul}</h3>
                  <p>{l.isi}</p>
                </li>
              ))}
            </ol>
            <p className="s-p s-tengah" data-reveal>Sesudah itu, sisa sesi dihitung dari absensi, jadi tidak perlu dihitung ulang.</p>
            <div className="s-tengah" data-reveal><Link href="/daftar-usaha" className="btn">{ctaUji}</Link></div>
          </div>
        </section>

        <div className="s-pembatas" />

        <section className="s-bagian" aria-labelledby="persona">
          <div className="s-wrap">
            <div className="s-kop s-kop-tengah" data-reveal>
              <span className="pill"><span className="dot" />Untuk siapa manfaatnya</span>
              <h2 id="persona" className="s-h2">Satu aplikasi,<br /><span className="s-aksen">dua cara pemakainya</span></h2>
            </div>
            <div className="s-3 s-2">
              {PERSONA.map((x, i) => (
                <article key={x.jenis} className="surface s-kartu s-cocok" data-reveal data-delay={i}>
                  <h3>{x.judul}</h3>
                  <ul>{x.butir.map((c) => <li key={c}><Icon name="check" className="ic h-ya" /><span>{c}</span></li>)}</ul>
                  <Link href={`/daftar-usaha?jenis=${x.jenis}`} className="btn btn-2">{x.tombol}</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="s-pembatas" />

        <section className="s-bagian" aria-labelledby="jujur">
          <div className="s-wrap">
            <div className="s-kop s-kop-tengah" data-reveal>
              <span className="pill"><span className="dot" />Jujur dulu</span>
              <h2 id="jujur" className="s-h2">KelolaKelas vs<br /><span className="s-aksen">WhatsApp dan Buku Catatan</span></h2>
              <p className="s-p">WhatsApp dan buku itu gratis dan fleksibel. Bedanya ada di waktu dan ketelitian yang kamu keluarkan. Bandingkan sendiri.</p>
            </div>
            <div className="s-banding">
              {BANDING.map((b, i) => (
                <div key={b.k} className="surface s-banding-baris" data-reveal data-delay={(i % 3) + 1}>
                  <span className="s-label">{b.k}</span>
                  <div className="s-banding-dua">
                    <div className="s-lama"><span className="s-label">WA / buku</span>{b.lama}</div>
                    <div className="s-baru"><span className="s-label">KelolaKelas</span>{b.baru}</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="s-p s-tengah" style={{ fontSize: 13.5, color: "var(--text-3)", maxWidth: 620 }} data-reveal>
              KelolaKelas tidak menahan uang les kamu dan tidak menjanjikan muridmu bertambah. Pengingat tagihan dikirim lewat email, dan tombol kirim WhatsApp menyiapkan pesannya, kamu tinggal tekan kirim.
            </p>
          </div>
        </section>

        <div className="s-pembatas" />

        <section id="preview" className="s-bagian" aria-labelledby="lihat">
          <div className="s-wrap">
            <div className="s-kop s-kop-tengah" data-reveal>
              <span className="pill"><span className="dot" />Lihat langsung</span>
              <h2 id="lihat" className="s-h2">Coba Sendiri<br /><span className="s-aksen">Tampilan Aplikasinya</span></h2>
              <p className="s-p">Ini tampilan asli panel owner. Pilih tab di atas ponsel, lalu klik, geser, dan ubah apa saja. Datanya contoh, tidak tersimpan.</p>
            </div>
            <PreviewApp />
            <div className="s-tengah" data-reveal><Link href="/daftar-usaha" className="btn">{ctaUji}</Link></div>
          </div>
        </section>

        <div className="s-pembatas" />

        <section className="s-bagian" aria-labelledby="solusi">
          <div className="s-wrap">
            <div className="s-kop s-kop-tengah" data-reveal>
              <span className="pill"><span className="dot" />Isi aplikasinya</span>
              <h2 id="solusi" className="s-h2">Yang kamu dapat<br /><span className="s-aksen">setelah daftar</span></h2>
              <p className="s-p">Dari murid pertama sampai rekap akhir bulan. Fitur bertanda Agensi untuk pemilik yang punya pelatih lain. Beberapa fitur tersedia mulai paket Tumbuh; lihat bagian Harga.</p>
            </div>
            <FiturGrid daftar={FITUR} />
          </div>
        </section>

        <div className="s-pembatas" />

        <section id="harga" className="s-bagian" aria-labelledby="paket">
          <div className="s-wrap">
            <div className="s-kop s-kop-tengah" data-reveal>
              <span className="pill"><span className="dot" />Harga</span>
              <h2 id="paket" className="s-h2">Mulai dari {HARGA_MULAI} <span style={{ whiteSpace: "nowrap" }}>per bulan.</span><br /><span className="s-aksen">Naik paket saat muridmu bertambah.</span></h2>
              <p className="s-p">Dua jenis pengguna, masing-masing tiga paket. Coba gratis {TRIAL_HARI} hari tanpa kartu, pilih paket setelah kamu yakin.</p>
            </div>
            <HargaPaket konfig={PROMO_PELANGGAN} awalMs={awalMs} tanpaBanding />
            <p className="h-catatan s-tengah">Harga per bulan untuk langganan KelolaKelas. Murid membayar les langsung ke rekeningmu, tidak lewat KelolaKelas. Perubahan harga tidak berlaku untuk periode yang sudah kamu bayar.</p>
            <div className="s-tengah"><Link href="/harga" className="link">Bandingkan semua fitur di halaman Harga <Icon name="arrow" className="ic" /></Link></div>
          </div>
        </section>

        <section className="s-bagian" aria-labelledby="aman" style={{ paddingTop: 0 }}>
          <div className="s-wrap">
            <div className="surface s-jaminan" data-reveal>
              <div className="s-kop"><h2 id="aman" className="s-h2 s-h2-aturan">Aturan main <span className="s-aksen">yang jelas</span></h2><p className="s-p">Beberapa hal yang kami pegang sejak awal.</p></div>
              <div className="s-jaminan-grid">
                {JAMINAN.map((j) => (
                  <div key={j.judul} className="s-jaminan-item"><span className="s-ikon"><Icon name={j.ikon} /></span><div><b>{j.judul}</b><p>{j.isi}</p></div></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="s-pembatas" />

        <section className="s-bagian" aria-labelledby="untuk">
          <div className="s-wrap">
            <div className="s-kop s-kop-tengah" data-reveal>
              <span className="pill"><span className="dot" />Untuk siapa?</span>
              <h2 id="untuk" className="s-h2">Apakah KelolaKelas cocok<br /><span className="s-aksen">untuk usahamu?</span></h2>
            </div>
            <div className="s-3 s-2">
              <article className="surface s-kartu s-cocok" data-reveal>
                <h3><span className="s-lencana ya">✓</span>Untuk kamu jika:</h3>
                <ul>{COCOK.map((c) => <li key={c}><Icon name="check" className="ic h-ya" /><span>{c}</span></li>)}</ul>
              </article>
              <article className="surface s-kartu s-cocok" data-reveal data-delay="1">
                <h3><span className="s-lencana tidak">✗</span>Bukan untuk kamu jika:</h3>
                <ul>{BUKAN.map((c) => <li key={c}><span className="s-silang" aria-hidden="true">✗</span><span>{c}</span></li>)}</ul>
              </article>
            </div>
          </div>
        </section>

        <div className="s-pembatas" />

        <section className="s-bagian" aria-labelledby="faq">
          <div className="s-wrap">
            <div className="s-kop s-kop-tengah" data-reveal>
              <span className="pill"><span className="dot" />FAQ</span>
              <h2 id="faq" className="s-h2">Pertanyaan<br /><span className="s-aksen">yang sering ditanya</span></h2>
            </div>
            <FaqAkordeon daftar={FAQ_LANDING} />
          </div>
        </section>

        <section className="s-akhir-bagian" aria-labelledby="mulai">
          <div className="s-hero-bg" aria-hidden="true"><i className="s-orb s-orb-1" /></div>
          <div className="s-wrap s-akhir-isi">
            <span className="pill" data-reveal><span className="dot" />Mulai hari ini</span>
            <h2 id="mulai" className="s-judul s-tengah" style={{ fontSize: "clamp(30px, 8.4vw, 54px)" }} data-reveal>
              <span className="s-baris-diam">Berhenti catat manual.</span>
              <span className="s-baris-diam redup">Mulai dari satu link.</span>
            </h2>
            <p className="s-lead s-tengah" data-reveal data-delay="1">Daftar, isi jadwal dan paketmu, lalu bagikan link ke murid. Gratis {TRIAL_HARI} hari.</p>
            <div className="s-cta s-tengah" data-reveal data-delay="2">
              <Link href="/daftar-usaha" className="btn s-kilau">{ctaUji} <Icon name="arrow" className="ic" /></Link>
            </div>
            <p className="s-kecil s-tengah" data-reveal data-delay="3">Tanpa kartu kredit · Murid tanpa akun · Data bisa diekspor kapan saja</p>
          </div>
        </section>
      </main>
      <SitusFooter />
    </div>
  );
}
