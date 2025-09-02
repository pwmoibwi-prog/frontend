
import { NavLink, NewsArticle, Activity, SocialLink, TeamMember, MembershipBenefit, Publication, StrategicPartner, AdminNavLink, User } from './types';
import { FacebookIcon, TwitterIcon, InstagramIcon, YoutubeIcon, MailIcon, PhoneIcon, ShieldIcon, UsersIcon, BookOpenIcon, DownloadIcon, LayoutGrid, Newspaper, Calendar, FileText, LogOut, HomeIcon, FileHeart, ContactIcon, SettingsIcon, FilePenLine, StarIcon } from './components/Icons';

export const NAV_LINKS: NavLink[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Berita', href: '/berita' },
  { label: 'Keanggotaan', href: '/keanggotaan' },
  { label: 'Kegiatan', href: '/kegiatan' },
  { label: 'Publikasi', href: '/publikasi' },
  { label: 'Kontak', href: '/kontak' },
];

export const NEWS_CATEGORIES = ['Semua', 'Nasional', 'Daerah', 'Industri Media', 'Advokasi', 'Teknologi Media'];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 1,
    title: 'PWMOI Gelar Pelatihan Jurnalistik Investigasi Digital',
    category: 'Nasional',
    date: '18 Agu 2024',
    imageUrl: 'https://picsum.photos/seed/news1/800/500',
    excerpt: 'Pelatihan ini bertujuan untuk meningkatkan kapasitas wartawan dalam menghadapi tantangan era digital dan memerangi disinformasi.',
    author: 'Redaksi PWMOI',
    tags: ['Pelatihan', 'Jurnalistik', 'Investigasi', 'Digital'],
    isFeaturedForMembers: true,
    content: `
      <p>Jakarta - Perkumpulan Wartawan Media Online Indonesia (PWMOI) sukses menyelenggarakan pelatihan jurnalistik investigasi digital yang diikuti oleh puluhan wartawan dari berbagai media online di seluruh Indonesia. Acara yang berlangsung selama dua hari ini bertujuan untuk membekali para jurnalis dengan keterampilan dan perangkat modern untuk melakukan liputan mendalam di era digital.</p>
      <p>Ketua Umum PWMOI, A.B. Cipto, S.H., dalam sambutannya menyatakan bahwa di tengah derasnya arus informasi dan maraknya disinformasi, kemampuan investigasi digital menjadi sebuah keharusan. "Wartawan tidak lagi cukup hanya mengandalkan wawancara dan data konvensional. Kita harus mampu melacak jejak digital, memverifikasi sumber secara online, dan menyajikan data secara akurat dan komprehensif," ujarnya.</p>
      <br/>
      <p>Materi pelatihan mencakup berbagai topik krusial, seperti Open-Source Intelligence (OSINT), teknik verifikasi foto dan video, keamanan digital bagi jurnalis, hingga visualisasi data investigasi. Para peserta diajak untuk langsung mempraktikkan materi dengan studi kasus yang relevan dengan kondisi di Indonesia.</p>
      <p>"Pelatihan ini membuka mata saya tentang banyaknya tools yang bisa dimanfaatkan untuk memperkaya laporan. Ini sangat membantu kami di daerah untuk bisa bersaing dan menghasilkan karya yang lebih berkualitas," kata seorang peserta dari media lokal di Sulawesi.</p>
      <p>PWMOI berkomitmen untuk terus mengadakan program peningkatan kapasitas serupa secara berkala sebagai bagian dari misinya untuk membangun ekosistem media online yang profesional dan beretika.</p>
    `
  },
  {
    id: 2,
    title: 'Advokasi Kebebasan Pers: Tantangan di Tahun Politik',
    category: 'Advokasi',
    date: '15 Agu 2024',
    imageUrl: 'https://picsum.photos/seed/news2/800/500',
    excerpt: 'Ketua Umum PWMOI menyoroti pentingnya independensi media sebagai pilar keempat demokrasi, terutama menjelang pemilu.',
    author: 'Tim Advokasi PWMOI',
    tags: ['Kebebasan Pers', 'Politik', 'Advokasi', 'Demokrasi'],
    isFeaturedForMembers: true,
    content: `
      <p>Menjelang tahun politik, tantangan terhadap kebebasan pers di Indonesia semakin kompleks. Perkumpulan Wartawan Media Online Indonesia (PWMOI) menyoroti adanya potensi tekanan, baik dari aktor politik maupun kelompok kepentingan, yang dapat mengancam independensi dan objektivitas media.</p>
      <p>Dalam sebuah diskusi publik yang digelar di Jakarta, Ketua Bidang Advokasi PWMOI, Rina Wijayanti, menekankan bahwa media memiliki tanggung jawab besar sebagai pilar keempat demokrasi. "Independensi redaksi adalah harga mati. Media tidak boleh terseret dalam polarisasi politik dan harus tetap menjadi anjing penjaga (watchdog) kekuasaan demi kepentingan publik," tegasnya.</p>
      <p>Beberapa tantangan utama yang diidentifikasi antara lain adalah meningkatnya kasus kriminalisasi terhadap jurnalis, serangan digital terhadap media yang kritis, serta penyebaran informasi palsu (hoax) yang masif untuk tujuan politik. PWMOI mendesak aparat penegak hukum untuk memberikan perlindungan maksimal bagi jurnalis yang menjalankan tugasnya dan mengusut tuntas setiap kasus kekerasan atau intimidasi.</p>
      <p>Organisasi juga mengajak seluruh insan pers untuk memperkuat solidaritas, berpegang teguh pada Kode Etik Jurnalistik, dan meningkatkan literasi digital masyarakat agar mampu membedakan informasi yang kredibel dan yang menyesatkan.</p>
    `
  },
  {
    id: 3,
    title: 'Kolaborasi PWMOI dengan Dewan Pers untuk UKW',
    category: 'Industri Media',
    date: '12 Agu 2024',
    imageUrl: 'https://picsum.photos/seed/news3/800/500',
    excerpt: 'Kerjasama ini diharapkan dapat meningkatkan profesionalisme dan etika wartawan media online di seluruh Indonesia.',
    author: 'Redaksi PWMOI',
    tags: ['UKW', 'Dewan Pers', 'Sertifikasi'],
    content: `<p>Kerjasama ini diharapkan dapat meningkatkan profesionalisme dan etika wartawan media online di seluruh Indonesia. Kolaborasi strategis ini bertujuan untuk mengakselerasi program Uji Kompetensi Wartawan (UKW) bagi anggota PWMOI di seluruh daerah.</p><p>Dengan adanya kerjasama ini, proses sertifikasi diharapkan menjadi lebih mudah diakses dan terstandarisasi, memastikan bahwa setiap wartawan media online memiliki kompetensi yang mumpuni sesuai dengan standar yang ditetapkan Dewan Pers.</p>`
  },
  {
    id: 4,
    title: 'Laporan Jurnalistik dari Anggota: Banjir di Pesisir',
    category: 'Daerah',
    date: '10 Agu 2024',
    imageUrl: 'https://picsum.photos/seed/news4/800/500',
    excerpt: 'Laporan mendalam mengenai dampak banjir rob terhadap masyarakat pesisir di Jawa Tengah.',
    author: 'Andi Pratama',
    authorId: 1,
    tags: ['Jawa Tengah', 'Banjir', 'Liputan Anggota'],
    content: `<p>Banjir rob kembali menerjang wilayah pesisir utara Jawa Tengah, meninggalkan dampak signifikan bagi ribuan warga. Laporan dari anggota kami di lapangan menunjukkan bahwa kenaikan permukaan air laut yang diperparah oleh kondisi cuaca ekstrem telah merendam pemukiman dan lahan pertanian. Warga berharap adanya solusi jangka panjang dari pemerintah daerah untuk mengatasi masalah yang terus berulang setiap tahunnya.</p>`
  },
  {
    id: 5,
    title: 'Pemanfaatan AI untuk Riset Berita: Peluang dan Ancaman',
    category: 'Teknologi Media',
    date: '05 Agu 2024',
    imageUrl: 'https://picsum.photos/seed/news5/800/500',
    excerpt: 'Diskusi panel PWMOI membahas bagaimana wartawan dapat memanfaatkan kecerdasan buatan secara etis dan efektif.',
    author: 'Tim Teknologi',
    tags: ['AI', 'Teknologi', 'Etika Jurnalistik'],
    content: `<p>Diskusi panel PWMOI membahas bagaimana wartawan dapat memanfaatkan kecerdasan buatan secara etis dan efektif. Penggunaan AI dapat mempercepat proses riset dan analisis data, namun juga membawa ancaman terkait potensi bias dan keakuratan informasi. Oleh karena itu, diperlukan pedoman yang jelas bagi para jurnalis.</p>`
  },
  {
    id: 6,
    title: 'Mendorong Regulasi yang Mendukung Keberlanjutan Media Digital',
    category: 'Advokasi',
    date: '01 Agu 2024',
    imageUrl: 'https://picsum.photos/seed/news6/800/500',
    excerpt: 'PWMOI aktif memberikan masukan kepada pemerintah terkait rancangan regulasi yang berpihak pada ekosistem media lokal.',
    author: 'Tim Advokasi PWMOI',
    tags: ['Regulasi', 'Publisher Rights', 'Media Digital'],
    content: `<p>PWMOI aktif memberikan masukan kepada pemerintah terkait rancangan regulasi yang berpihak pada ekosistem media lokal. Salah satu fokus utama adalah mendorong adanya regulasi publisher rights yang adil, sehingga media lokal dapat memperoleh pendapatan yang layak dari konten yang mereka produksi dan didistribusikan oleh platform digital besar.</p>`
  }
];

export const ACTIVITIES: Activity[] = [
    {
        id: 1,
        title: 'Seminar Nasional: Media & Demokrasi',
        date: '25 Juli 2024',
        time: '09:00 - 16:00 WIB',
        location: 'Hotel Indonesia Kempinski, Jakarta',
        category: 'Seminar',
        imageUrl: 'https://picsum.photos/seed/activity1/800/500',
        description: 'Diskusi panel bersama tokoh pers, akademisi, dan pemerintah membahas peran media dalam menjaga iklim demokrasi yang sehat di Indonesia. Sesi ini akan menggali tantangan dan peluang bagi media di era pasca-pemilu, serta merumuskan rekomendasi untuk kebijakan yang mendukung kebebasan pers.',
        isUpcoming: false,
        galleryImages: [
            'https://picsum.photos/seed/gallery1a/600/400',
            'https://picsum.photos/seed/gallery1b/600/400',
            'https://picsum.photos/seed/gallery1c/600/400',
            'https://picsum.photos/seed/gallery1d/600/400',
        ]
    },
    {
        id: 2,
        title: 'Workshop Cek Fakta dan Verifikasi Berita',
        date: '10 Juni 2024',
        time: '10:00 - 15:00 WIB',
        location: 'Sekretariat PWMOI, Jakarta',
        category: 'Workshop',
        imageUrl: 'https://picsum.photos/seed/activity2/800/500',
        description: 'Anggota PWMOI dibekali tools dan metode terkini untuk melakukan verifikasi informasi secara cepat dan akurat. Workshop ini mencakup teknik investigasi digital, penggunaan OSINT, dan cara mengidentifikasi deepfake.',
        isUpcoming: false,
        galleryImages: [
            'https://picsum.photos/seed/gallery2a/600/400',
            'https://picsum.photos/seed/gallery2b/600/400',
        ]
    },
    {
        id: 3,
        title: 'PWMOI Award 2024',
        date: '9 Februari 2024',
        time: '19:00 - 22:00 WIB',
        location: 'Ballroom Ritz-Carlton, Jakarta',
        category: 'Penganugerahan',
        imageUrl: 'https://picsum.photos/seed/activity3/800/500',
        description: 'Malam penganugerahan bagi karya jurnalistik terbaik anggota PWMOI sebagai bentuk apresiasi dan motivasi untuk terus menghasilkan liputan yang berkualitas dan berdampak bagi masyarakat.',
        isUpcoming: false,
        galleryImages: [
            'https://picsum.photos/seed/gallery3a/600/400',
            'https://picsum.photos/seed/gallery3b/600/400',
            'https://picsum.photos/seed/gallery3c/600/400',
        ]
    },
    {
        id: 4,
        title: 'Webinar: Etika Jurnalistik di Era Media Sosial',
        date: '15 September 2024',
        time: '14:00 - 16:00 WIB',
        location: 'Online via Zoom',
        category: 'Webinar',
        imageUrl: 'https://picsum.photos/seed/activity4/800/500',
        description: 'Pelatihan online tentang bagaimana menjaga prinsip etika jurnalisme saat meliput dan menyebarkan berita di platform media sosial. Diskusi akan mencakup studi kasus viral dan batasan antara kecepatan dan akurasi.',
        isUpcoming: true,
    },
    {
        id: 5,
        title: 'Konferensi Pers Tahunan PWMOI',
        date: '10 Oktober 2024',
        time: '10:00 - 12:00 WIB',
        location: 'Gedung Dewan Pers, Jakarta',
        category: 'Konferensi Pers',
        imageUrl: 'https://picsum.photos/seed/activity5/800/500',
        description: 'Pemaparan laporan tahunan mengenai kondisi kebebasan pers di Indonesia dan agenda advokasi PWMOI ke depan. Acara ini terbuka untuk seluruh media dan pemangku kepentingan.',
        isUpcoming: true,
    }
];

export const SOCIAL_LINKS: SocialLink[] = [
    { name: 'Facebook', href: '#', icon: FacebookIcon },
    { name: 'Twitter', href: '#', icon: TwitterIcon },
    { name: 'Instagram', href: '#', icon: InstagramIcon },
    { name: 'Youtube', href: '#', icon: YoutubeIcon },
];

export const CONTACT_INFO = [
    { name: 'sekretariat@pwmoi.or.id', href: 'mailto:sekretariat@pwmoi.or.id', icon: MailIcon },
    { name: '+62 812 3456 7890', href: 'https://wa.me/6281234567890', icon: PhoneIcon },
];

export const TEAM_MEMBERS: TeamMember[] = [
    { id: 1, name: 'A.B. Cipto, S.H.', position: 'Ketua Umum', imageUrl: 'https://picsum.photos/seed/ketua/400/400' },
    { id: 2, name: 'Dr. Sarah Puspita', position: 'Sekretaris Jenderal', imageUrl: 'https://picsum.photos/seed/sekjen/400/400' },
    { id: 3, name: 'Budi Hartono, M.I.Kom', position: 'Bendahara Umum', imageUrl: 'https://picsum.photos/seed/bendahara/400/400' },
    { id: 4, name: 'Rina Wijayanti', position: 'Ketua Bidang Advokasi', imageUrl: 'https://picsum.photos/seed/advokasi/400/400' },
    { id: 5, name: 'Agus Setiawan', position: 'Ketua Bidang Organisasi', imageUrl: 'https://picsum.photos/seed/organisasi/400/400' },
    { id: 6, name: 'Dewi Lestari', position: 'Ketua Bidang Pendidikan', imageUrl: 'https://picsum.photos/seed/pendidikan/400/400' },
];

export const MEMBERSHIP_BENEFITS: MembershipBenefit[] = [
    { id: 1, title: 'Advokasi & Perlindungan Hukum', description: 'Mendapatkan pendampingan hukum terkait sengketa pers dan perlindungan dalam menjalankan tugas jurnalistik.', icon: ShieldIcon },
    { id: 2, title: 'Jaringan Profesional', description: 'Terhubung dengan ribuan wartawan dari berbagai media di seluruh Indonesia untuk kolaborasi dan berbagi informasi.', icon: UsersIcon },
    { id: 3, title: 'Peningkatan Kapasitas', description: 'Akses eksklusif ke berbagai pelatihan, workshop, dan seminar untuk meningkatkan kompetensi jurnalistik Anda.', icon: BookOpenIcon },
];

export const PUBLICATIONS: Publication[] = [
    { 
        id: 1, 
        title: 'Sikap Resmi PWMOI terkait RUU Penyiaran', 
        date: '15 Mei 2024', 
        excerpt: 'PWMOI menyoroti beberapa pasal yang berpotensi mengancam kebebasan pers dan kreativitas di ruang digital.', 
        fileUrl: '#',
        imageUrl: 'https://picsum.photos/seed/pub1/800/1100',
        content: '<p>Dokumen ini merinci analisis mendalam PWMOI terhadap draf Rancangan Undang-Undang (RUU) Penyiaran yang sedang dibahas. Kami mengidentifikasi beberapa poin krusial yang dapat berdampak signifikan pada independensi media dan kebebasan berekspresi. Sikap resmi ini disusun berdasarkan masukan dari para anggota, pakar hukum, dan pemangku kepentingan industri media untuk memberikan kontribusi konstruktif kepada legislatif.</p><p>Kami mendorong adanya dialog terbuka untuk merevisi pasal-pasal yang berpotensi multitafsir dan dapat digunakan sebagai alat untuk membungkam kritik. Keberlanjutan ekosistem media yang sehat bergantung pada regulasi yang adil dan tidak represif.</p>',
        fileType: 'PDF',
        fileSize: '1.2 MB',
        pages: 8,
    },
    { 
        id: 2, 
        title: 'Laporan Tahunan Kebebasan Pers Indonesia 2023', 
        date: '03 Mei 2024', 
        excerpt: 'Dokumen komprehensif yang memetakan tantangan dan kemajuan kebebasan pers di Indonesia sepanjang tahun 2023.', 
        fileUrl: '#',
        imageUrl: 'https://picsum.photos/seed/pub2/800/1100',
        content: '<p>Laporan ini merupakan hasil riset dan pemantauan PWMOI selama tahun 2023. Di dalamnya, kami menyajikan data mengenai kasus kekerasan terhadap jurnalis, tantangan regulasi, serta perkembangan ekosistem media digital. Laporan ini bertujuan untuk menjadi acuan bagi pemerintah, akademisi, dan masyarakat sipil dalam merumuskan kebijakan yang lebih baik untuk melindungi kebebasan pers di Indonesia.</p>',
        fileType: 'PDF',
        fileSize: '5.7 MB',
        pages: 42,
    },
    { 
        id: 3, 
        title: 'Panduan Peliputan Pemilu Damai untuk Media Online', 
        date: '10 Januari 2024', 
        excerpt: 'Berisi pedoman praktis bagi wartawan dalam meliput proses pemilu secara netral, akurat, dan beretika.', 
        fileUrl: '#',
        imageUrl: 'https://picsum.photos/seed/pub3/800/1100',
        content: '<p>Dalam rangka mendukung pelaksanaan pemilu yang damai dan informatif, PWMOI menerbitkan panduan ini sebagai rujukan bagi seluruh anggota. Panduan ini mencakup tips praktis tentang verifikasi informasi, peliputan yang berimbang, menghindari ujaran kebencian, dan menjaga keselamatan diri di lapangan. Kami berharap panduan ini dapat membantu jurnalis untuk berkontribusi positif dalam proses demokrasi.</p>',
        fileType: 'PDF',
        fileSize: '2.5 MB',
        pages: 15,
    },
];

export const STRATEGIC_PARTNERS: StrategicPartner[] = [
  { name: 'Dewan Pers', logoUrl: 'https://i.imgur.com/gVZmZ46.png', websiteUrl: '#' },
  { name: 'Kementerian Kominfo', logoUrl: 'https://i.imgur.com/gVZmZ46.png', websiteUrl: '#' },
  { name: 'Aliansi Jurnalis Independen', logoUrl: 'https://i.imgur.com/gVZmZ46.png', websiteUrl: '#' },
  { name: 'Google News Initiative', logoUrl: 'https://i.imgur.com/gVZmZ46.png', websiteUrl: '#' },
  { name: 'Internews', logoUrl: 'https://i.imgur.com/gVZmZ46.png', websiteUrl: '#' },
  { name: 'UNESCO', logoUrl: 'https://i.imgur.com/gVZmZ46.png', websiteUrl: '#' },
];

export const ADMIN_NAV_LINKS: AdminNavLink[] = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutGrid },
    { label: 'Kelola Berita', href: '/admin/berita', icon: Newspaper },
    { label: 'Kelola Kegiatan', href: '/admin/kegiatan', icon: Calendar },
    { label: 'Kelola Anggota', href: '/admin/anggota', icon: UsersIcon },
    { label: 'Kelola Publikasi', href: '/admin/publikasi', icon: FileText },
    { label: 'Pengaturan', href: '/admin/pengaturan', icon: SettingsIcon },
];

export const MEMBER_NAV_LINKS: AdminNavLink[] = [
    { label: 'Dashboard', href: '/member/dashboard', icon: LayoutGrid },
    { label: 'Profil Saya', href: '/member/profil', icon: UsersIcon },
    { label: 'Berita Pilihan', href: '/member/featured-news', icon: StarIcon },
    { label: 'Kelola Berita Saya', href: '/member/berita', icon: Newspaper, requiresManageNews: true },
];

export const DUMMY_MEMBERS: User[] = [
    { id: 1, name: 'Andi Pratama', media: 'Info Cepat News', email: 'andi@infonews.com', status: 'Approved', registeredDate: '2024-08-01', canManageNews: true, role: 'member' },
    { id: 2, name: 'Citra Kirana', media: 'Media Terkini', email: 'citra@media.id', status: 'Pending', registeredDate: '2024-08-10', canManageNews: false, role: 'member' },
    { id: 3, name: 'Bagus Santoso', media: 'Portal Berita Rakyat', email: 'bagus.s@portal.com', status: 'Approved', registeredDate: '2024-07-25', canManageNews: false, role: 'member' },
    { id: 4, name: 'Diana Sari', media: 'Jurnal Digital', email: 'diana.sari@jurnal.co', status: 'Rejected', registeredDate: '2024-08-05', canManageNews: false, role: 'member' },
    { id: 5, name: 'Eko Wahyudi', media: 'Warta Online', email: 'eko.w@warta.com', status: 'Pending', registeredDate: '2024-08-12', canManageNews: false, role: 'member' },
    { id: 99, name: 'Admin PWMOI', media: 'PWMOI Pusat', email: 'admin@pwmoi.or.id', status: 'Approved', registeredDate: '2024-01-01', canManageNews: true, role: 'admin' },
];