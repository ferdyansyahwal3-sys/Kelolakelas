import { TRIAL_HARI } from "./paketLangganan";
import { GRACE_HARI, TANGGUH_HARI } from "./langganan";

export interface Tanya { t: string; j: string }

/** Alamat kontak tunggal (footer, Kebijakan Privasi, Syarat, email invoice). Dipantau Ferdy. */
export const EMAIL_KONTAK = "kelolakelas4@gmail.com";

export const FAQ_LANDING: Tanya[] = [
  { t: `Benarkah coba gratis ${TRIAL_HARI} hari tanpa kartu?`, j: `Benar. Daftar, isi jadwal, dan coba KelolaKelas selama ${TRIAL_HARI} hari tanpa memasukkan kartu. Tidak ada tagihan yang terbit sendiri.` },
  { t: `Apa yang terjadi setelah ${TRIAL_HARI} hari?`, j: `Kalau kamu belum berlangganan saat masa coba habis, akses ditutup dan tidak ada tagihan otomatis. Pilih paket sebelum hari ke-${TRIAL_HARI} supaya jadwal dan murid tetap bisa dipakai.` },
  { t: "Saya sudah pakai WhatsApp dan buku catatan. Apakah harus pindah semuanya?", j: "Tidak harus sekaligus. WhatsApp tetap bisa kamu pakai untuk ngobrol dengan murid. KelolaKelas mengambil bagian yang paling menyita waktu: tanya jam kosong, bukti transfer, dan hitung sisa sesi. Kamu bisa mulai dengan beberapa murid selama masa coba." },
  { t: "Murid dan orang tua saya tidak mau ribet. Bagaimana?", j: "Murid tidak perlu membuat akun atau menginstal apa pun. Mereka membuka link usahamu, memilih slot, mengisi data, transfer, lalu mengunggah bukti. Setelah kamu ACC, mereka mendapat link pribadi untuk melihat sisa sesi dan jadwal." },
  { t: "Uang murid lewat mana?", j: "Langsung ke rekening kamu. Murid transfer, lalu mengunggah bukti bayar; kamu cek dan ACC. KelolaKelas tidak menahan dan tidak menyalurkan uang les." },
  { t: "Bagaimana cara menagih perpanjangan ke murid?", j: "Sistem mengirim pengingat tagihan lewat email ke murid yang punya email, tiga hari sebelum jatuh tempo, di hari jatuh tempo, dan tiga hari setelahnya. Untuk lewat WhatsApp, ada tombol kirim dengan pesan yang sudah terisi, kamu tinggal tekan kirim." },
  { t: "Bagaimana dengan data anak-anak?", j: "Data murid dipakai untuk menjalankan les kamu dan dibatasi seperlunya, yaitu nama, usia, nomor WhatsApp orang tua, kehadiran, dan catatan latihan. Bukti bayar disimpan privat. Penjelasan lengkap, termasuk bagian data anak, ada di Kebijakan Privasi." },
  { t: "Cocok untuk usaha apa saja?", j: "Pelatih dan pengajar yang mengatur jadwal, kuota, dan pembayaran sendiri: renang, yoga, pilates, gym PT, badminton, tenis, bela diri, musik, bimbel, tari, dan sejenisnya. KelolaKelas bukan untuk sewa lapangan dan tidak memakai sistem membership." },
  { t: "Kalau saya berhenti berlangganan, data saya bagaimana?", j: `Data bisa diekspor kapan saja. Setelah masa aktif habis ada masa tenggang ${GRACE_HARI} hari dengan akses penuh, lalu ${TANGGUH_HARI} hari hanya bisa melihat dan mengekspor data. Catatan: kalau masa coba habis dan kamu belum pernah berlangganan, akses langsung ditutup.` },
  { t: "Saya mengajar sendiri, nanti punya pelatih lain. Bisa pindah?", j: "Bisa. Naik dari paket Guru Les ke Agensi/Club kapan saja, dan datamu ikut." },
];

export const FAQ_HARGA: Tanya[] = [
  { t: "Apa bedanya Guru Les dan Agensi/Club?", j: "Guru Les untuk kamu yang mengajar sendiri. Agensi/Club untuk pemilik yang punya pelatih lain: ada undangan pelatih, halaman jadwal pelatih, bagi hasil atau gaji, ganti pelatih sekali jadwal, dan pemberitahuan per pelatih." },
  { t: "Apakah harga di halaman ini sudah final untuk yang ditagih?", j: "Ya. Harga di halaman ini adalah harga yang ditagih per bulan. Perubahan harga tidak berlaku untuk periode yang sudah kamu bayar." },
  { t: "Bayar tahunan lebih hemat berapa?", j: "Bayar 10 bulan untuk 12 bulan, atau gratis 2 bulan, untuk paket mana pun." },
  { t: "Apa yang dihitung sebagai murid aktif?", j: "Murid yang masih punya paket berjalan. Murid yang sudah nonaktif tidak menghabiskan jatah." },
  { t: "Bagaimana cara bayar langganan?", j: "Lewat tagihan di menu Langganan. Kamu bisa bayar dengan virtual account atau QRIS, dan langganan aktif otomatis setelah pembayaran terkonfirmasi." },
  { t: "Apa yang terjadi kalau muridku melewati batas paket?", j: "Kamu tetap bisa melihat dan mengelola data yang ada, tetapi tidak bisa menambah murid baru sampai naik paket atau ada murid yang dinonaktifkan." },
  { t: `Apakah masa coba ${TRIAL_HARI} hari memotong masa langganan?`, j: "Tidak. Trial gratis dan terpisah. Masa langganan baru dihitung setelah kamu membayar." },
];
