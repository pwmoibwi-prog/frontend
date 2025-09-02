

import React, { useState } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NewsPage from './pages/NewsPage';
import MembershipPage from './pages/MembershipPage';
import ActivitiesPage from './pages/ActivitiesPage';
import PublicationsPage from './pages/PublicationsPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
// Admin Imports
import AdminLayout from './layouts/AdminLayout';
import DashboardPage from './pages/admin/DashboardPage';
import ManageNewsPage from './pages/admin/ManageNewsPage';
import ManageActivitiesPage from './pages/admin/ManageActivitiesPage';
import ManageMembersPage from './pages/admin/ManageMembersPage';
import ManagePublicationsPage from './pages/admin/ManagePublicationsPage';
import SettingsPage from './pages/admin/SettingsPage';
import ManageAboutPage from './pages/admin/ManageAboutPage';
import ManageHomePage from './pages/admin/ManageHomePage';
import ManageMembershipPage from './pages/admin/ManageMembershipPage';
import ManageContactPage from './pages/admin/ManageContactPage';
import ManageGlobalPage from './pages/admin/ManageGlobalPage';
import NewsDetailPage from './pages/NewsDetailPage';
import ManageAdsPage from './pages/admin/ManageAdsPage';
import ActivityDetailPage from './pages/ActivityDetailPage';
import PublicationDetailPage from './pages/PublicationDetailPage';
import ManageActivityFormPage from './pages/admin/ManageActivityFormPage';
import ManageNewsFormPage from './pages/admin/ManageNewsFormPage';
import ManagePublicationFormPage from './pages/admin/ManagePublicationFormPage';
// Member Imports
import MemberLayout from './layouts/MemberLayout';
import MemberDashboardPage from './pages/member/MemberDashboardPage';
import MemberProfilePage from './pages/member/MemberProfilePage';
import MemberFeaturedNewsPage from './pages/member/MemberFeaturedNewsPage';
import MemberNewsPage from './pages/member/MemberNewsPage';
import MemberNewsFormPage from './pages/member/MemberNewsFormPage';

import { STRATEGIC_PARTNERS, TEAM_MEMBERS, NAV_LINKS, CONTACT_INFO, SOCIAL_LINKS, DUMMY_MEMBERS, NEWS_ARTICLES, ACTIVITIES, PUBLICATIONS } from './constants';
// FIX: Import contexts, hooks and related types from types.ts to break circular dependency
import { User, NewsArticle, Activity, Publication, SiteContent, DataContext, AuthContext, SiteContentContext, useAuth } from './types';


// --- CONTEXTS MOVED TO types.ts TO PREVENT CIRCULAR DEPENDENCIES ---


const initialChairman = TEAM_MEMBERS.find(m => m.position === 'Ketua Umum');
const initialSiteContent: SiteContent = {
    homePage: {
        hero: {
            heading: 'Mengawal Kebebasan Pers, \n Membangun Media Berkualitas.',
            subheading: 'PWMOI hadir sebagai wadah bagi jurnalis media online untuk bertumbuh, berinovasi, dan menjaga integritas profesi di era digital.',
            imageUrl: 'https://picsum.photos/seed/hero/1600/900'
        },
        welcome: {
            message: `"Selamat datang di rumah digital Perkumpulan Wartawan Media Online Indonesia. Di tengah arus informasi yang deras, peran kita sebagai jurnalis menjadi semakin krusial. PWMOI berkomitmen untuk menjadi garda terdepan dalam menjaga marwah jurnalisme, meningkatkan kompetensi anggota, dan memastikan publik mendapatkan informasi yang akurat dan terpercaya."\n\n"Mari bersama-sama kita perkuat solidaritas, junjung tinggi kode etik, dan terus beradaptasi dengan perkembangan teknologi untuk masa depan pers Indonesia yang lebih baik."`,
            chairmanName: initialChairman?.name || 'A.B. Cipto, S.H.',
            chairmanTitle: initialChairman?.position || 'Ketua Umum PWMOI',
            chairmanImageUrl: initialChairman?.imageUrl || 'https://picsum.photos/seed/ketua/500/500',
        },
        partners: STRATEGIC_PARTNERS,
    },
    membershipPage: {
        header: {
            title: 'Gabung Bersama PWMOI',
            subtitle: 'Jadilah bagian dari komunitas jurnalis media online terkemuka di Indonesia. Dapatkan akses ke jaringan, perlindungan, dan program pengembangan kapasitas yang kami tawarkan.'
        },
        benefits: [
            { id: 1, title: 'Advokasi & Perlindungan Hukum', description: 'Mendapatkan pendampingan hukum terkait sengketa pers dan perlindungan dalam menjalankan tugas jurnalistik.', icon: 'ShieldIcon' },
            { id: 2, title: 'Jaringan Profesional', description: 'Terhubung dengan ribuan wartawan dari berbagai media di seluruh Indonesia untuk kolaborasi dan berbagi informasi.', icon: 'UsersIcon' },
            { id: 3, title: 'Peningkatan Kapasitas', description: 'Akses eksklusif ke berbagai pelatihan, workshop, dan seminar untuk meningkatkan kompetensi jurnalistik Anda.', icon: 'BookOpenIcon' },
        ],
        requirements: [
            'Warga Negara Indonesia (WNI).',
            'Bekerja sebagai wartawan di media online yang terverifikasi atau memenuhi standar perusahaan pers.',
            'Menyetujui dan bersedia mematuhi AD/ART serta Kode Etik Jurnalistik.',
            'Mengisi formulir pendaftaran secara lengkap dan benar.',
            'Melampirkan dokumen yang diperlukan (KTP, Kartu Pers, contoh karya jurnalistik).',
        ],
        infoBox: {
            text: 'Setelah mendaftar, aplikasi Anda akan melalui proses verifikasi oleh tim keanggotaan. Anda akan dihubungi untuk informasi lebih lanjut.'
        }
    },
    aboutPage: {
        header: {
            title: "Tentang PWMOI",
            subtitle: "Mengenal lebih dekat Perkumpulan Wartawan Media Online Indonesia, organisasi profesi yang berkomitmen pada pers yang bebas, berkualitas, dan beretika."
        },
        vision: 'Menjadi organisasi profesi wartawan media online terdepan yang profesional, berintegritas, dan adaptif terhadap perkembangan teknologi, serta menjadi pilar utama dalam menjaga kebebasan pers dan kualitas informasi publik di Indonesia.',
        mission: [
            'Meningkatkan kompetensi dan profesionalisme anggota melalui pendidikan dan pelatihan berkelanjutan.',
            'Memberikan perlindungan dan advokasi hukum bagi anggota dalam menjalankan tugas jurnalistik.',
            'Mendorong penerapan Kode Etik Jurnalistik di seluruh media online anggota.',
            'Membangun sinergi strategis dengan pemerintah, masyarakat, dan pemangku kepentingan lainnya.'
        ],
        history: 'Didirikan pada tahun 2017, PWMOI lahir dari keprihatinan para jurnalis senior terhadap pesatnya pertumbuhan media online yang tidak diimbangi dengan peningkatan kualitas dan profesionalisme. Sejak awal, PWMOI berfokus pada pembinaan, advokasi, dan standarisasi profesi wartawan di era digital untuk melawan disinformasi dan membangun ekosistem pers yang sehat.',
        team: TEAM_MEMBERS,
        adArtUrl: '#',
    },
    contactPage: {
        header: {
            title: "Kontak & Pengaduan",
            subtitle: "Kami siap menerima masukan, pertanyaan, atau laporan Anda. Silakan hubungi kami melalui detail kontak di bawah ini atau gunakan formulir yang tersedia."
        },
        mapImageUrl: 'https://picsum.photos/seed/map/800/400',
        latitude: '-6.175392',
        longitude: '106.827153',
    },
    global: {
        header: {
            institutionName: 'PWMOI',
            logoUrl: '',
            navLinks: NAV_LINKS,
            ctaButton: { text: 'Login', href: '/login' },
        },
        footer: {
            profile: 'Perkumpulan Wartawan Media Online Indonesia (PWMOI) adalah organisasi profesi yang berkomitmen mengawal kebebasan pers dan membangun ekosistem media online yang berkualitas, profesional, dan beretika.',
            address: 'Sekretariat PWMOI\nJl. Pers No. 1, Jakarta Pusat, Indonesia',
            email: CONTACT_INFO.find(c => c.href.startsWith('mailto:'))?.name || 'sekretariat@pwmoi.or.id',
            phone: CONTACT_INFO.find(c => c.href.startsWith('https://wa.me/'))?.name || '+62 812 3456 7890',
            socialLinks: SOCIAL_LINKS,
            copyright: `© ${new Date().getFullYear()} PWMOI. All rights reserved.`,
        }
    },
    ads: {
        leaderboard: {
            enabled: true,
            adType: 'image',
            code: `<!-- Contoh Kode Iklan Adsense -->\n<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxxxxxxxxxxxxx" crossorigin="anonymous"></script>\n<!-- PWMOI_Leaderboard -->\n<ins class="adsbygoogle"\n     style="display:inline-block;width:728px;height:90px"\n     data-ad-client="ca-pub-xxxxxxxxxxxxxxxx"\n     data-ad-slot="1234567890"></ins>\n<script>\n     (adsbygoogle = window.adsbygoogle || []).push({});\n</script>`,
            imageUrl: 'https://picsum.photos/seed/ad-leaderboard/728/90',
            destinationUrl: '#',
        },
        sidebar: {
            enabled: true,
            adType: 'image',
            code: `<!-- Contoh Kode Iklan Adsense -->\n<!-- PWMOI_Sidebar_300x250 -->\n<ins class="adsbygoogle"\n     style="display:inline-block;width:300px;height:250px"\n     data-ad-client="ca-pub-xxxxxxxxxxxxxxxx"\n     data-ad-slot="2345678901"></ins>\n<script>\n     (adsbygoogle = window.adsbygoogle || []).push({});\n</script>`,
            imageUrl: 'https://picsum.photos/seed/ad-sidebar/300/250',
            destinationUrl: '#',
        },
        inArticle: {
            enabled: true,
            adType: 'image',
            code: `<!-- Contoh Kode Iklan Adsense -->\n<!-- PWMOI_InArticle -->\n<ins class="adsbygoogle"\n     style="display:block; text-align:center;"\n     data-ad-layout="in-article"\n     data-ad-format="fluid"\n     data-ad-client="ca-pub-xxxxxxxxxxxxxxxx"\n     data-ad-slot="3456789012"></ins>\n<script>\n     (adsbygoogle = window.adsbygoogle || []).push({});\n</script>`,
            imageUrl: 'https://picsum.photos/seed/ad-inarticle/300/250',
            destinationUrl: '#',
        }
    }
};

const AppContent: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isMemberRoute = location.pathname.startsWith('/member');
  const { currentUser } = useAuth();

  // --- Admin Route Protection ---
  if (isAdminRoute) {
    if (!currentUser) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }
    if (currentUser.role !== 'admin') {
      return <Navigate to="/member/dashboard" replace />;
    }
    return (
      <AdminLayout>
        <Routes>
          <Route path="/admin/dashboard" element={<DashboardPage />} />
          <Route path="/admin/berita" element={<ManageNewsPage />} />
          <Route path="/admin/berita/tambah" element={<ManageNewsFormPage />} />
          <Route path="/admin/berita/edit/:id" element={<ManageNewsFormPage />} />
          <Route path="/admin/kegiatan" element={<ManageActivitiesPage />} />
          <Route path="/admin/kegiatan/tambah" element={<ManageActivityFormPage />} />
          <Route path="/admin/kegiatan/edit/:id" element={<ManageActivityFormPage />} />
          <Route path="/admin/anggota" element={<ManageMembersPage />} />
          <Route path="/admin/publikasi" element={<ManagePublicationsPage />} />
          <Route path="/admin/publikasi/tambah" element={<ManagePublicationFormPage />} />
          <Route path="/admin/publikasi/edit/:id" element={<ManagePublicationFormPage />} />
          <Route path="/admin/pengaturan" element={<SettingsPage />} />
          <Route path="/admin/pengaturan/tentang" element={<ManageAboutPage />} />
          <Route path="/admin/pengaturan/beranda" element={<ManageHomePage />} />
          <Route path="/admin/pengaturan/keanggotaan" element={<ManageMembershipPage />} />
          <Route path="/admin/pengaturan/kontak" element={<ManageContactPage />} />
          <Route path="/admin/pengaturan/global" element={<ManageGlobalPage />} />
          <Route path="/admin/pengaturan/iklan" element={<ManageAdsPage />} />
        </Routes>
      </AdminLayout>
    );
  }

  // --- Member Route Protection ---
  if (isMemberRoute) {
    if (!currentUser) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }
    if (currentUser.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    const MemberNewsProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
        if (!currentUser?.canManageNews) {
            return <Navigate to="/member/dashboard" replace />;
        }
        return <>{children}</>;
    };

    return (
      <MemberLayout>
        <Routes>
          <Route path="/member/dashboard" element={<MemberDashboardPage />} />
          <Route path="/member/profil" element={<MemberProfilePage />} />
          <Route path="/member/featured-news" element={<MemberFeaturedNewsPage />} />
          <Route path="/member/berita" element={<MemberNewsProtectedRoute><MemberNewsPage /></MemberNewsProtectedRoute>} />
          <Route path="/member/berita/tambah" element={<MemberNewsProtectedRoute><MemberNewsFormPage /></MemberNewsProtectedRoute>} />
          <Route path="/member/berita/edit/:id" element={<MemberNewsProtectedRoute><MemberNewsFormPage /></MemberNewsProtectedRoute>} />
        </Routes>
      </MemberLayout>
    );
  }

  // --- Public Routes ---
  return (
    <div className="bg-pwmoi-light font-sans text-slate-800 flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tentang" element={<AboutPage />} />
          <Route path="/berita/:id" element={<NewsDetailPage />} />
          <Route path="/berita" element={<NewsPage />} />
          <Route path="/keanggotaan" element={<MembershipPage />} />
          <Route path="/kegiatan/:id" element={<ActivityDetailPage />} />
          <Route path="/kegiatan" element={<ActivitiesPage />} />
          <Route path="/publikasi/:id" element={<PublicationDetailPage />} />
          <Route path="/publikasi" element={<PublicationsPage />} />
          <Route path="/kontak" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};


function App() {
  const [siteContent, setSiteContent] = useState<SiteContent>(initialSiteContent);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // --- Data State ---
  const [news, setNews] = useState<NewsArticle[]>(NEWS_ARTICLES);
  const [activities, setActivities] = useState<Activity[]>(ACTIVITIES);
  const [publications, setPublications] = useState<Publication[]>(PUBLICATIONS);
  const [members, setMembers] = useState<User[]>(DUMMY_MEMBERS);

  // --- Data Mutators ---
  const addNews = (article: NewsArticle) => setNews(prev => [article, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  const updateNews = (article: NewsArticle) => setNews(prev => prev.map(n => n.id === article.id ? article : n));
  const deleteNews = (id: number) => setNews(prev => prev.filter(n => n.id !== id));

  const addActivity = (activity: Activity) => setActivities(prev => [activity, ...prev]);
  const updateActivity = (activity: Activity) => setActivities(prev => prev.map(a => a.id === activity.id ? activity : a));
  const deleteActivity = (id: number) => setActivities(prev => prev.filter(a => a.id !== id));

  const addPublication = (publication: Publication) => setPublications(prev => [publication, ...prev]);
  const updatePublication = (publication: Publication) => setPublications(prev => prev.map(p => p.id === publication.id ? publication : p));
  const deletePublication = (id: number) => setPublications(prev => prev.filter(p => p.id !== id));

  const updateMember = (member: User) => setMembers(prev => prev.map(m => m.id === member.id ? member : m));


  const login = (user: User) => {
    // In a real app, you'd fetch full user details. Here we find them from state.
    const memberDetails = members.find(m => m.email === user.email);
    setCurrentUser(memberDetails || user);
  };
  const logout = () => setCurrentUser(null);
  
  const dataContextValue = {
    news, activities, publications, members,
    addNews, updateNews, deleteNews,
    addActivity, updateActivity, deleteActivity,
    addPublication, updatePublication, deletePublication,
    updateMember,
  };

  return (
    <SiteContentContext.Provider value={{ siteContent, setSiteContent }}>
       <AuthContext.Provider value={{ currentUser, login, logout }}>
        <DataContext.Provider value={dataContextValue}>
          <AppContent />
        </DataContext.Provider>
      </AuthContext.Provider>
    </SiteContentContext.Provider>
  );
}

export default App;