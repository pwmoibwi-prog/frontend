
import React, { createContext, useContext } from 'react';

export interface NavLink {
  label: string;
  href: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  excerpt: string;
  author: string;
  tags: string[];
  content: string;
  authorId?: number;
  isFeaturedForMembers?: boolean;
}

export interface Activity {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  imageUrl: string;
  description: string;
  isUpcoming?: boolean;
  galleryImages?: string[];
}

export interface SocialLink {
  name: string;
  href: string;
  icon: React.ElementType;
}

export interface TeamMember {
    id: number;
    name: string;
    position: string;
    imageUrl: string;
}

export type BenefitIconName = 'ShieldIcon' | 'UsersIcon' | 'BookOpenIcon';

export interface MembershipBenefit {
    id: number;
    title: string;
    description: string;
    icon: React.ElementType;
}

export interface ContextMembershipBenefit {
    id: number;
    title: string;
    description: string;
    icon: BenefitIconName;
}

export interface Publication {
    id: number;
    title: string;
    date: string;
    excerpt: string;
    fileUrl: string;
    imageUrl: string;
    content: string;
    fileType: string;
    fileSize: string;
    pages: number;
}

export interface StrategicPartner {
  name: string;
  logoUrl: string;
  websiteUrl: string;
}

export interface AdminNavLink {
    label: string;
    href: string;
    icon: React.ElementType;
    requiresManageNews?: boolean;
}

export interface User {
    id: number;
    name: string;
    media: string;
    email: string;
    status: 'Approved' | 'Pending' | 'Rejected';
    registeredDate: string;
    canManageNews?: boolean;
    role?: 'admin' | 'member';
}

export interface CtaButton {
  text: string;
  href: string;
}

export interface HeaderContent {
  institutionName: string;
  logoUrl: string;
  navLinks: NavLink[];
  ctaButton: CtaButton;
}

export interface FooterContent {
  profile: string;
  address: string;
  email: string;
  phone: string;
  socialLinks: SocialLink[];
  copyright: string;
}

export interface GlobalContent {
  header: HeaderContent;
  footer: FooterContent;
}

export interface AboutPageContent {
  header: {
    title: string;
    subtitle: string;
  };
  vision: string;
  mission: string[];
  history: string;
  team: TeamMember[];
  adArtUrl: string;
}

export interface ContactPageContent {
  header: {
    title: string;
    subtitle: string;
  };
  mapImageUrl: string;
  latitude?: string;
  longitude?: string;
}

export interface AdSlot {
  enabled: boolean;
  adType: 'code' | 'image';
  code: string;
  imageUrl: string;
  destinationUrl: string;
}

export interface AdContent {
  leaderboard: AdSlot;
  sidebar: AdSlot;
  inArticle: AdSlot;
}

// --- Data Context (for dynamic content like news, members) ---
export interface DataContextType {
    news: NewsArticle[];
    activities: Activity[];
    publications: Publication[];
    members: User[];
    addNews: (article: NewsArticle) => void;
    updateNews: (article: NewsArticle) => void;
    deleteNews: (id: number) => void;
    addActivity: (activity: Activity) => void;
    updateActivity: (activity: Activity) => void;
    deleteActivity: (id: number) => void;
    addPublication: (publication: Publication) => void;
    updatePublication: (publication: Publication) => void;
    deletePublication: (id: number) => void;
    updateMember: (member: User) => void;
}
export const DataContext = createContext<DataContextType | undefined>(undefined);
export const useData = () => {
    const context = useContext(DataContext);
    if (!context) throw new Error('useData must be used within a DataProvider');
    return context;
};
// --- End Data Context ---

// --- Site Content Context ---
export interface HomePageContent {
    hero: { heading: string; subheading: string; imageUrl: string; };
    welcome: { message: string; chairmanName: string; chairmanTitle: string; chairmanImageUrl: string; };
    partners: StrategicPartner[];
}

export interface MembershipPageContent {
    header: { title: string; subtitle: string; };
    benefits: ContextMembershipBenefit[];
    requirements: string[];
    infoBox: { text: string; };
}

export interface SiteContent { 
    homePage: HomePageContent;
    membershipPage: MembershipPageContent;
    aboutPage: AboutPageContent;
    contactPage: ContactPageContent;
    global: GlobalContent;
    ads: AdContent;
}
export interface SiteContentContextType { siteContent: SiteContent; setSiteContent: React.Dispatch<React.SetStateAction<SiteContent>>; }

export const SiteContentContext = createContext<SiteContentContextType | undefined>(undefined);

export const useSiteContent = () => {
    const context = useContext(SiteContentContext);
    if (context === undefined) {
        throw new Error('useSiteContent must be used within a SiteContentProvider');
    }
    return context;
};
// --- End Site Content Context ---

// --- Auth Context ---
export interface AuthContextType {
  currentUser: User | null;
  login: (user: User) => void;
  logout: () => void;
}
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
// --- End Auth Context ---
