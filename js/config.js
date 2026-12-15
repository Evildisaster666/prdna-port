/* =====================================================================
   FILE KONFIGURASI WEBSITE — cukup edit file ini untuk mengganti konten.

   ATURAN PENTING
   1. Teks selalu diapit tanda kutip "..."
   2. Setiap baris/blok dipisahkan koma ,
   3. Data yang belum ada biarkan kosong: ""  (website akan memberi penjelasan)
   4. Path gambar ditulis TANPA garis miring di depan:
        benar : "assets/images/gallery/foto.jpg"
        salah : "/assets/images/gallery/foto.jpg"
   5. Huruf besar/kecil nama file harus sama persis (Foto.JPG ≠ foto.jpg)
   ===================================================================== */

window.SITE = {

  /* ---------- IDENTITAS ---------- */
  profile: {
    name: "Himawan Adi Pradana, S.Pd.",
    shortName: "Himawan Adi Pradana",
    initials: "HAP",
    profession: "Guru Program Keahlian Teknik Jaringan Komputer dan Telekomunikasi (TJKT)",
    school: "SMK Muhammadiyah 1 Wonosobo",
    photo: "assets/images/profile/foto-profil.svg",
    cv: "",                       // contoh: "assets/docs/CV.pdf"
    motto: "Faith in Heart, Tech in Hand",

    heroTitle: "Building Future Through Technology and Education",
    heroRoles: ["Educator", "Network Technology Specialist", "Technology Enthusiast"],
    heroDescription: "Selamat datang di personal portfolio saya. Sebuah ruang digital yang mendokumentasikan perjalanan, pengalaman, karya, dan inovasi dalam dunia pendidikan vokasi, teknologi jaringan komputer, telekomunikasi, serta pengembangan pembelajaran berbasis teknologi.",

    about: [
      "Saya merupakan seorang pendidik di bidang Teknik Jaringan Komputer dan Telekomunikasi (TJKT) di SMK Muhammadiyah 1 Wonosobo. Saya memiliki ketertarikan pada pengembangan teknologi jaringan, telekomunikasi, Internet of Things, serta inovasi pembelajaran berbasis teknologi.",
      "Dalam kegiatan pembelajaran, saya berupaya menghubungkan materi teori dengan praktik nyata agar peserta didik memiliki kompetensi yang sesuai dengan kebutuhan dunia kerja dan perkembangan teknologi."
    ],
    fields: "Teknik Komputer, Jaringan Komputer, Telekomunikasi, Fiber Optic, Informatika, Internet of Things (IoT), dan Teknologi Pendidikan",
    learningFocus: "Pendidikan vokasi, pembelajaran berbasis proyek, pengembangan kompetensi peserta didik, inovasi pembelajaran, serta kolaborasi dengan DUDI",
    interests: "Jaringan komputer, fiber optic, IoT, otomasi, dan AI untuk pendidikan",

    // Kosongkan sampai datanya benar. Contoh:
    // education:  ["S1 Pendidikan ..., Universitas ... (tahun)"]
    // experience: ["Guru TJKT, SMK ... (tahun – sekarang)"]
    education: [],
    experience: []
  },

  /* ---------- KONTAK & MEDIA SOSIAL ---------- */
  contact: {
    email: "",          // contoh: "nama@email.com"
    whatsapp: "",       // format internasional tanpa + dan spasi, contoh: "6281234567890"
    instagram: "",      // tautan lengkap: "https://instagram.com/username"
    facebook: "",
    linkedin: "",
    github: "",
    formspree: "",      // contoh: "https://formspree.io/f/abcdwxyz"
    waGreeting: "Halo Pak Himawan, saya menghubungi Anda melalui website portfolio."
  },

  /* ---------- KOMPETENSI ----------
     icon: lihat daftar nama ikon di js/icons.js                        */
  expertise: [
    { title: "Networking", icon: "network", summary: "Membangun, mengonfigurasi, dan memperbaiki jaringan komputer.",
      items: [["Computer Networking","network"],["LAN Configuration","cable"],["Router and Switch Configuration","router"],["MikroTik","server"],["TCP/IP","layers"],["Network Troubleshooting","wrench"],["Wireless Networking","wifi"]] },
    { title: "Fiber Optic", icon: "fiber", summary: "Instalasi, penyambungan, dan pengukuran jaringan serat optik.",
      items: [["Fiber Optic Installation","cable"],["Fiber Optic Splicing","link"],["Optical Power Measurement","gauge"],["OTDR","activity"],["Link Budget Analysis","chart"],["FTTx Infrastructure","home"]] },
    { title: "Hardware and Computer", icon: "monitor", summary: "Perakitan, instalasi, dan pemeliharaan perangkat komputer.",
      items: [["Computer Hardware","chip"],["PC Assembly","monitor"],["Hardware Troubleshooting","wrench"],["Operating System Installation","disc"],["Computer Maintenance","shield"]] },
    { title: "Internet of Things", icon: "chip", summary: "Perangkat terhubung berbasis mikrokontroler, sensor, dan aktuator.",
      items: [["Arduino","chip"],["ESP32","wifi"],["Electronic Components","zap"],["Sensors and Actuators","gauge"],["IoT-Based Automation","refresh"],["Embedded System","server"]] },
    { title: "Programming and Technology", icon: "code", summary: "Pengembangan web dan pemanfaatan teknologi untuk berkarya.",
      items: [["HTML","code"],["CSS","layers"],["JavaScript","terminal"],["AI-Assisted Development","spark"],["Web Development","globe"],["Educational Technology","book"]] },
    { title: "Educational Technology", icon: "book", summary: "Merancang pengalaman belajar digital yang aktif dan terukur.",
      items: [["Project-Based Learning","folder"],["Digital Learning Media","play"],["AI for Education","spark"],["Interactive Learning Games","game"],["Digital Assessment","check"]] }
  ],

  /* ---------- TEACHING PORTFOLIO ----------
     Isi "link" dengan tautan Google Drive / YouTube / dokumen.         */
  teaching: [
    { title: "Teaching Materials", icon: "book", summary: "Perangkat ajar dan bahan belajar.", link: "",
      items: [ {name:"Modul Ajar", link:""}, {name:"RPP atau perangkat pembelajaran", link:""}, {name:"LKPD", link:""}, {name:"Bahan presentasi", link:""}, {name:"Materi praktik", link:""} ] },
    { title: "Learning Activities", icon: "users", summary: "Ragam kegiatan belajar di kelas dan laboratorium.", link: "",
      items: [ {name:"Pembelajaran teori", link:""}, {name:"Pembelajaran praktik", link:""}, {name:"Pembelajaran berbasis proyek", link:""}, {name:"Diskusi kelompok", link:""}, {name:"Simulasi jaringan", link:""} ] },
    { title: "Assessment and Evaluation", icon: "check", summary: "Pengukuran capaian dan perbaikan pembelajaran.", link: "",
      items: [ {name:"Asesmen sumatif", link:""}, {name:"Asesmen formatif", link:""}, {name:"Uji kompetensi", link:""}, {name:"Penilaian praktik", link:""}, {name:"Evaluasi pembelajaran", link:""} ] },
    { title: "Industry Collaboration", icon: "link", summary: "Kerja sama dengan Dunia Usaha dan Dunia Industri.", link: "",
      items: [ {name:"Sinkronisasi kurikulum bersama DUDI", link:""}, {name:"Guru tamu", link:""}, {name:"Orang tua mengajar", link:""}, {name:"Pembelajaran bersama industri", link:""}, {name:"Kegiatan PKL", link:""} ] }
  ],

  /* ---------- PROYEK ----------
     id       : unik, huruf kecil, tanpa spasi (dipakai di alamat halaman detail)
     categories: Networking, Fiber Optic, IoT, Programming, Educational Technology, Electronics
     status   : ubah bila proyek sudah benar-benar selesai
     Bagian yang dikosongkan akan tampil sebagai "belum dilengkapi".     */
  projects: [
    { id: "smart-trashbin", title: "Smart Trashbin", status: "Dokumentasi belum dilengkapi",
      image: "assets/images/projects/smart-trashbin.svg",
      categories: ["IoT","Electronics","Programming"],
      summary: "Konsep tempat sampah yang membuka otomatis saat sensor mendeteksi objek.",
      overview: "Tempat sampah otomatis berbasis Arduino atau ESP32 dengan sensor pendeteksi objek dan mekanisme pembuka otomatis.",
      background: "Tutup tempat sampah yang dibuka tanpa disentuh membantu menjaga kebersihan sekaligus menjadi media belajar otomasi yang dekat dengan keseharian.",
      objectives: ["Menerapkan konsep IoT dan sistem otomasi","Melatih pembacaan sensor dan pengendalian aktuator","Menyusun dokumentasi perancangan perangkat"],
      components: ["Arduino atau ESP32","Sensor pendeteksi objek (misalnya ultrasonik)","Motor servo","Catu daya dan kabel jumper"],
      technology: ["Arduino IDE","C/C++ untuk mikrokontroler"],
      principle: ["Sensor membaca keberadaan objek di depan tempat sampah","Mikrokontroler membandingkan jarak dengan batas yang ditentukan","Servo membuka tutup","Tutup menutup kembali setelah jeda waktu"],
      implementation: "", results: "", gallery: [] },
    { id: "smart-parking-gate", title: "Smart Parking Gate", status: "Dokumentasi belum dilengkapi",
      image: "assets/images/projects/smart-parking.svg",
      categories: ["IoT","Electronics","Programming"],
      summary: "Konsep palang parkir otomatis dengan indikator lampu dan tampilan LCD.",
      overview: "Sistem palang parkir otomatis menggunakan ESP32 atau Arduino, sensor ultrasonik, servo motor, LCD I2C, indikator traffic light, dan monitoring kondisi sistem.",
      background: "Gerbang parkir merupakan contoh nyata sistem otomasi yang menggabungkan masukan sensor, logika kendali, dan keluaran yang terlihat.",
      objectives: ["Merancang alur kendali palang berbasis sensor","Menampilkan status sistem pada LCD dan lampu indikator","Melatih troubleshooting rangkaian dan program"],
      components: ["ESP32 atau Arduino","Sensor ultrasonik","Servo motor","LCD I2C","LED merah, kuning, hijau","Catu daya"],
      technology: ["Arduino IDE","C/C++ untuk mikrokontroler","Komunikasi I2C"],
      principle: ["Sensor ultrasonik mendeteksi kendaraan","Lampu indikator berganti sesuai kondisi","Servo mengangkat palang","LCD menampilkan status","Palang turun setelah kendaraan lewat"],
      implementation: "", results: "", gallery: [] },
    { id: "fiber-optic-learning", title: "Fiber Optic Learning Project", status: "Dokumentasi belum dilengkapi",
      image: "assets/images/projects/fiber-optic.svg",
      categories: ["Fiber Optic","Networking"],
      summary: "Rancangan pembelajaran praktik instalasi, penyambungan, dan pengukuran redaman.",
      overview: "Proyek pembelajaran instalasi fiber optic: praktik penyambungan kabel, pengukuran redaman, dan pengenalan perangkat jaringan fiber optic.",
      background: "Kompetensi serat optik relevan dengan kebutuhan industri telekomunikasi sehingga perlu dipelajari melalui praktik langsung.",
      objectives: ["Mengenal perangkat jaringan fiber optic","Melakukan penyambungan kabel sesuai prosedur keselamatan","Mengukur dan menafsirkan redaman"],
      components: ["Kabel fiber optic","Fusion splicer","Cleaver dan stripper","Optical Power Meter","OTDR"],
      technology: ["Fusion splicing","Pengukuran optik","Konsep FTTx"],
      principle: ["Kabel dikupas dan dibersihkan","Ujung serat dipotong rata dengan cleaver","Serat disambung menggunakan splicer","Redaman diukur lalu dibandingkan dengan link budget"],
      implementation: "", results: "", gallery: [] },
    { id: "network-infrastructure", title: "Network Infrastructure Project", status: "Dokumentasi belum dilengkapi",
      image: "assets/images/projects/network.svg",
      categories: ["Networking"],
      summary: "Rancangan praktik topologi, konfigurasi LAN, router, switch, dan troubleshooting.",
      overview: "Perancangan topologi, konfigurasi jaringan LAN, router, dan switch, serta troubleshooting jaringan.",
      background: "Perancangan dan pemeliharaan jaringan adalah kompetensi inti program keahlian TJKT.",
      objectives: ["Merancang topologi jaringan","Mengonfigurasi router dan switch","Menemukan dan memperbaiki gangguan secara sistematis"],
      components: ["Router (misalnya MikroTik)","Switch","Kabel UTP dan konektor RJ45","LAN tester","Komputer klien"],
      technology: ["TCP/IP","Pengalamatan IP dan subnetting","Simulator jaringan"],
      principle: ["Menyusun topologi dan rencana IP","Memasang dan menguji kabel","Mengonfigurasi perangkat","Menguji konektivitas dan mencatat hasil"],
      implementation: "", results: "", gallery: [] },
    { id: "educational-game", title: "Educational Game Development", status: "Dokumentasi belum dilengkapi",
      image: "assets/images/projects/edu-game.svg",
      categories: ["Educational Technology","Programming"],
      summary: "Gagasan game dan kuis interaktif untuk Informatika, jaringan, dan fiber optic.",
      overview: "Pengembangan game pembelajaran Informatika, pengenalan perangkat jaringan, fiber optic, sistem kuis interaktif, dan pemanfaatan AI untuk media belajar.",
      background: "Media interaktif dapat membantu peserta didik berlatih dengan umpan balik langsung.",
      objectives: ["Menyediakan media belajar yang interaktif","Mengenalkan perangkat jaringan dan fiber optic","Memanfaatkan AI secara bertanggung jawab dalam pengembangan media"],
      components: ["Komputer atau ponsel","Peramban web","Bank soal dan aset visual"],
      technology: ["HTML","CSS","JavaScript","AI-assisted development"],
      principle: ["Peserta didik memilih materi","Sistem menampilkan tantangan atau soal","Jawaban dinilai otomatis","Skor dan umpan balik ditampilkan"],
      implementation: "", results: "", gallery: [] },
    { id: "automotive-electronic", title: "Automotive Electronic Project", status: "Dokumentasi belum dilengkapi",
      image: "assets/images/projects/automotive.svg",
      categories: ["Electronics","Programming"],
      summary: "Konsep kontrol LED dan beberapa mode kerja perangkat dengan mikrokontroler.",
      overview: "Proyek elektronika berbasis mikrokontroler berupa sistem kontrol LED dan pengendalian beberapa mode kerja perangkat.",
      background: "Pengaturan mode lampu merupakan contoh penerapan elektronika dan pemrograman yang mudah diamati.",
      objectives: ["Mengendalikan LED dengan mikrokontroler","Membuat beberapa mode kerja","Memahami dasar proteksi rangkaian"],
      components: ["Mikrokontroler","LED dan resistor","Tombol atau saklar","Catu daya sesuai spesifikasi"],
      technology: ["C/C++ untuk mikrokontroler"],
      principle: ["Pengguna menekan tombol pilihan","Mikrokontroler membaca masukan","Program menjalankan pola sesuai mode"],
      implementation: "", results: "", gallery: [] }
  ],

  /* ---------- GALERI KEGIATAN ----------
     Menambah foto: salin satu blok { ... }, tempel, lalu ubah isinya.
     link = tautan album/dokumentasi lengkap (boleh kosong).            */
  galleryFullLink: "",
  gallery: [
    { image: "assets/images/gallery/mengajar.svg", category: "Teaching Activities", caption: "Contoh tempat foto kegiatan mengajar", link: "" },
    { image: "assets/images/gallery/proyek-siswa.svg", category: "Student Projects", caption: "Contoh tempat foto karya peserta didik", link: "" },
    { image: "assets/images/gallery/industri.svg", category: "Industry Collaboration", caption: "Contoh tempat foto kolaborasi industri", link: "" },
    { image: "assets/images/gallery/sekolah.svg", category: "School Activities", caption: "Contoh tempat foto kegiatan sekolah", link: "" },
    { image: "assets/images/gallery/workshop.svg", category: "Training and Workshop", caption: "Contoh tempat foto pelatihan atau workshop", link: "" },
    { image: "assets/images/gallery/pengembangan.svg", category: "Professional Development", caption: "Contoh tempat foto pengembangan profesional", link: "" }
  ],

  /* ---------- ARTIKEL ----------
     published: false = diberi label "Contoh". Ubah ke true setelah ditulis.
     date     : format "2027-01-31"
     content  : tiap teks = satu paragraf. Awali "## " untuk subjudul.   */
  articles: [
    { id: "contoh-jaringan", published: false, title: "[Judul artikel jaringan komputer]", date: "", category: "Computer Networking",
      thumbnail: "assets/images/thumbnails/artikel-jaringan.svg",
      summary: "Tempat ringkasan artikel. Tuliskan 1–2 kalimat tentang isi tulisan Anda.",
      content: ["Ini contoh artikel, belum diterbitkan.", "## Contoh subjudul", "Ganti paragraf ini dengan tulisan Anda melalui js/config.js."] },
    { id: "contoh-fiber", published: false, title: "[Judul artikel fiber optic]", date: "", category: "Fiber Optic Technology",
      thumbnail: "assets/images/thumbnails/artikel-fiber.svg",
      summary: "Tempat ringkasan artikel tentang teknologi serat optik.",
      content: ["Ini contoh artikel, belum diterbitkan.", "Ganti paragraf ini dengan tulisan Anda melalui js/config.js."] },
    { id: "contoh-ai", published: false, title: "[Judul artikel AI dalam pendidikan]", date: "", category: "AI in Education",
      thumbnail: "assets/images/thumbnails/artikel-ai.svg",
      summary: "Tempat ringkasan artikel tentang pemanfaatan AI dalam pembelajaran.",
      content: ["Ini contoh artikel, belum diterbitkan.", "Ganti paragraf ini dengan tulisan Anda melalui js/config.js."] }
  ],
  articleCategories: ["Computer Networking","Fiber Optic Technology","Internet of Things","Educational Technology","AI in Education","Vocational Education","Teaching Experience"],

  /* ---------- GURU MAPEL (untuk siswa) ----------
     Tambah guru: salin satu blok { ... }, tempel, ubah isinya.
     whatsapp: format 62812..., tanpa + dan spasi. email boleh kosong.
     Guru yang nomornya kosong tetap tampil, tombolnya memberi penjelasan.
     Baris pertama memakai kontak pemilik situs (contact di atas).     */
  teachersNote: "Pilih guru, tulis pesan singkat, lalu kirim lewat WhatsApp. Sebutkan nama dan kelas Anda. Jangan kirim kata sandi atau data pribadi.",
  topics: ["Bertanya materi", "Tugas atau proyek", "Nilai atau remedial", "Izin atau kehadiran", "PKL", "Lainnya"],
  teachers: [
    { name: "Himawan Adi Pradana, S.Pd.", subject: "Teknik Jaringan Komputer dan Telekomunikasi (TJKT)", whatsapp: "", email: "", useOwnerContact: true },
    { name: "[Nama guru]", subject: "[Mata pelajaran]", whatsapp: "", email: "" },
    { name: "[Nama guru]", subject: "[Mata pelajaran]", whatsapp: "", email: "" },
    { name: "[Nama guru]", subject: "[Mata pelajaran]", whatsapp: "", email: "" }
  ],

  /* ---------- SERTIFIKAT & PENGHARGAAN ---------- */
  certificates: [
    { type: "Sertifikat Pelatihan", name: "[Nama kegiatan]", issuer: "[Nama lembaga]", year: "[Tahun]", image: "assets/images/certificates/pelatihan.svg" },
    { type: "Sertifikat Kompetensi", name: "[Nama kompetensi]", issuer: "[Nama lembaga]", year: "[Tahun]", image: "assets/images/certificates/kompetensi.svg" },
    { type: "Sertifikat Workshop", name: "[Nama workshop]", issuer: "[Nama lembaga]", year: "[Tahun]", image: "assets/images/certificates/workshop.svg" },
    { type: "Penghargaan", name: "[Nama penghargaan]", issuer: "[Nama pemberi]", year: "[Tahun]", image: "assets/images/certificates/penghargaan.svg" },
    { type: "Pengembangan Profesional", name: "[Nama kegiatan]", issuer: "[Nama lembaga]", year: "[Tahun]", image: "assets/images/certificates/pengembangan.svg" }
  ]
};
