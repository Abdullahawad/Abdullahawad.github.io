export type Lang = 'ar' | 'en';

export interface LocalizedString {
  ar: string;
  en: string;
}

export interface LocalizedStringArray {
  ar: string[];
  en: string[];
}

export type ProjectCategory = 'platform' | 'mobile' | 'ai' | 'extension' | 'concept' | string;
export type ProjectStatusKey = 'delivered' | 'pilot' | 'advanced' | 'milestone' | 'concept' | string;

export interface ProjectAchievement {
  text: LocalizedString | string;
  verified: boolean;
}

export interface ProjectItem {
  id: string;
  code: string;
  category: ProjectCategory;
  title: LocalizedString | string;
  subtitle: LocalizedString | string;
  status: {
    key: ProjectStatusKey;
    label: LocalizedString | string;
  };
  role: LocalizedString | string;
  problem: LocalizedString | string;
  solution: LocalizedString | string;
  stack: string[];
  achievements: ProjectAchievement[];
  nextEvidence: LocalizedStringArray | string[];
  links: {
    demo?: string;
    repo?: string;
    external?: string;
  };
  images: string[];
}

export interface WorkItem {
  id: string;
  title: LocalizedString | string;
  sub: LocalizedString | string;
  views: string;
  type: 'vertical' | 'design' | string;
  aspect?: string;
  poster: string;
  link: string;
  video: string;
}

export interface ServiceItem {
  num: string;
  title: LocalizedString | string;
  desc: LocalizedString | string;
  price: string;
  showCardPrice: boolean;
  tagLeft: string;
  tagRight: string;
  img: string;
  iconPath: string;
  chips: LocalizedStringArray | string[];
  sampleWorks: number[];
}

export interface BentoCardItem {
  num: string;
  title: LocalizedString | string;
  sub: LocalizedString | string;
  img: string;
  link: string;
}

export interface ClientGridItem {
  type: 'shot' | 'logo' | 'cta' | 'bento';
  wave: number;
  span?: '' | 'tall' | 'wide';
  title?: LocalizedString | string;
  sub?: LocalizedString | string;
  scale?: number;
  img?: string;
  link?: string;
  cards?: BentoCardItem[];
}

export interface ClientsData {
  watermark: string;
  items: ClientGridItem[];
}

export interface BrandConfig {
  theme: {
    defaultMode: 'dark' | 'light';
    defaultLang: Lang;
    accentColor: string;
    accentSecondary: string;
    pageBgDark: string;
    pageBgDeepDark: string;
    pageFgDark: string;
    pageBgLight: string;
    pageFgLight: string;
    fontArabic: string;
    fontLatin: string;
    fontMono: string;
    glassRadius: number;
    glassBlur: number;
    logoSvgViewBox: string;
    logoSvgPath: string;
  };
  sections: Record<string, boolean>;
  media: {
    heroCutout: string;
    heroCutoutFallback: string;
    studioBgImage: string;
    mobileHeroCamera: string;
    aboutPortrait: string;
    showreelVideo: string;
    showreelStrip: string[];
  };
  contact: {
    whatsappNumber: string;
    whatsappDisplay: string;
    instagramHandle: string;
    instagramUrl: string;
    email: string;
    timezone: string;
  };
  stats: {
    totalViews: string;
    projectsCount: string;
    clientsCount: string;
    yearsCount: string;
  };
}

export type I18nDictionary = Record<string, Record<string, string>>;

export function localize(val: LocalizedString | string | undefined, lang: Lang): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val.ar || '';
}

export function localizeArray(val: LocalizedStringArray | string[] | undefined, lang: Lang): string[] {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  return val[lang] || val.ar || [];
}
